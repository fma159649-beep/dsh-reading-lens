import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';

import { createAnalysisHandler } from '../index.js';

const successText = JSON.stringify({
  documentTitle: '小石潭记',
  overview: '借清幽的石潭抒发被贬后的孤寂。',
  passages: [{
    title: '小石潭记',
    genre: '文言文',
    gist: '发现石潭，赏景，记下清冷心境。',
    translation: '从小丘向西走一百二十步。',
    keyPoints: [{ point: '心乐之', explanation: '心里为之高兴。' }],
  }],
  questions: [{ stem: '作者的情感发生了怎样的变化？', difficulty: 4, rationale: '需要梳理情感脉络并推断变化原因。' }],
});

const imageRaw = {
  subject: '语文',
  documentTitle: '纸上的光',
  overview: '旧书店的灯光照亮童年。',
  transcribedText: '纸上的光\n\n旧书店的光照亮童年。\n\n1. 文章围绕“光”写了什么？',
  transcriptionNote: '没有模糊之处。',
  passages: [{
    title: '纸上的光',
    genre: '现代文',
    gist: '一盏台灯与一间旧书店。',
    emotionalAnalysis: '从怀念写到感念，情感温暖而克制。',
    emotionKeywords: ['怀念'],
    goldenSentences: [{ text: '旧书店的光照亮童年。', note: '以光写记忆。' }],
  }],
  questions: [{ stem: '1. 文章围绕“光”写了什么？', difficulty: 2, rationale: '需要概括与光有关的事件。' }],
};

function fakeContext(options = {}) {
  const captured = { config: null, request: null, savedImages: [] };
  const ctx = {
    captured,
    agentDefaultModel: { currentSelection: () => ({ provider: 'fake', model: 'fake-model' }) },
    attachments: {
      imageLimits: options.imageLimits ?? { maxImageBytes: 15 * 1024 * 1024 },
      isAttachmentError: (error) => Boolean(error && error.attachmentError),
      async saveImage(input) {
        if (options.saveImageError) throw options.saveImageError;
        captured.savedImages.push(input);
        return {
          attachmentId: `att-fake-${captured.savedImages.length}`,
          mediaType: input.mediaType,
          bytes: input.data.length,
          width: 1240,
          height: 968,
          name: input.name,
        };
      },
    },
    llm: {
      async prepareCall(config) {
        captured.config = config;
        return {
          config,
          inputModalities: options.inputModalities ?? ['text', 'image'],
          async *stream(request) {
            captured.request = request;
            const isImage = Array.isArray(request.messages?.[0]?.content)
              && request.messages[0].content.some((block) => block && block.type === 'image');
            const output = isImage && options.imageOutput !== undefined
              ? options.imageOutput
              : options.output ?? successText;
            yield { type: 'text-delta', index: 0, text: output };
            yield { type: 'finish', reason: { kind: 'stop' } };
          },
        };
      },
    },
  };
  return ctx;
}

async function withServer(options, run) {
  const ctx = fakeContext(options);
  const handler = createAnalysisHandler(ctx, options);
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`, ctx);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

async function postJson(base, payload, headers = {}) {
  return fetch(`${base}/api/reading-lens/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(payload),
  });
}

test('handler returns normalized JSON for an authenticated same-origin POST', async () => {
  await withServer({}, async (base) => {
    const response = await postJson(base, { text: '从小丘西行百二十步……', filename: '小石潭记.txt' }, {
      Origin: base,
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /application\/json/);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.equal(body.result.documentTitle, '小石潭记');
    assert.equal(body.result.questions[0].difficulty, 4);
    assert.equal(body.meta.inputChars, 11);
  });
});

test('handler rejects unsupported methods, origins, content types, and bad JSON', async () => {
  await withServer({}, async (base) => {
    const get = await fetch(`${base}/api/reading-lens/analyze`);
    assert.equal(get.status, 405);
    assert.equal(get.headers.get('allow'), 'POST');

    const crossOrigin = await postJson(base, { text: 'abc' }, { Origin: 'https://example.invalid' });
    assert.equal(crossOrigin.status, 403);

    const wrongType = await fetch(`${base}/api/reading-lens/analyze`, { method: 'POST', body: 'abc' });
    assert.equal(wrongType.status, 415);

    const badJson = await fetch(`${base}/api/reading-lens/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad',
    });
    assert.equal(badJson.status, 400);
    assert.equal((await badJson.json()).code, 'BAD_REQUEST');
  });
});

test('handler returns the configured input limit as a non-retryable 413', async () => {
  await withServer({ maxInputChars: 10 }, async (base) => {
    const response = await postJson(base, { text: '12345678901' });
    assert.equal(response.status, 413);
    const body = await response.json();
    assert.equal(body.ok, false);
    assert.equal(body.code, 'INPUT_TOO_LONG');
    assert.equal(body.retryable, false);
  });
});

test('handler keeps provider failures readable and retryable', async () => {
  await withServer({ output: 'not json' }, async (base) => {
    const response = await postJson(base, { text: '这是一段测试文本。' });
    assert.equal(response.status, 502);
    const body = await response.json();
    assert.equal(body.ok, false);
    assert.equal(body.code, 'MODEL_BAD_JSON');
    assert.equal(body.retryable, true);
  });
});

test('handler accepts an image, stores it through attachments, and returns transcription metadata', async () => {
  await withServer({ imageOutput: JSON.stringify(imageRaw) }, async (base, ctx) => {
    const response = await postJson(base, {
      kind: 'image',
      filename: '题目.png',
      image: { data: Buffer.from('fake png bytes').toString('base64'), mediaType: 'image/png' },
    });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.equal(body.result.documentTitle, '纸上的光');
    assert.equal(body.result.transcribedText, imageRaw.transcribedText);
    assert.equal(body.result.transcriptionNote, imageRaw.transcriptionNote);
    assert.equal(body.meta.source, 'image');
    assert.equal(body.meta.inputChars, Array.from(imageRaw.transcribedText).length);
    assert.deepEqual(body.meta.image, { width: 1240, height: 968, mediaType: 'image/png' });
    assert.equal(ctx.captured.savedImages.length, 1);
    assert.equal(ctx.captured.savedImages[0].name, '题目.png');
    assert.equal(ctx.captured.savedImages[0].mediaType, 'image/png');
    assert.deepEqual(ctx.captured.request.messages[0].content[1], {
      type: 'image',
      attachment: {
        attachmentId: 'att-fake-1', mediaType: 'image/png', bytes: 14, width: 1240, height: 968, name: '题目.png',
      },
    });
    assert.equal(ctx.captured.request.system.includes('transcribedText'), true);
  });
});

test('handler validates image kind, media type, non-empty data, and host image limits', async () => {
  await withServer({ imageOutput: JSON.stringify(imageRaw) }, async (base) => {
    const unsupported = await postJson(base, {
      kind: 'image', filename: 'a.gif', image: { data: Buffer.from('gif').toString('base64'), mediaType: 'image/gif' },
    });
    assert.equal(unsupported.status, 415);
    assert.equal((await unsupported.json()).code, 'IMAGE_UNSUPPORTED');

    const empty = await postJson(base, {
      kind: 'image', filename: 'a.png', image: { data: '', mediaType: 'image/png' },
    });
    assert.equal(empty.status, 400);
    assert.equal((await empty.json()).code, 'IMAGE_INVALID');

    const missing = await postJson(base, { kind: 'image', filename: 'a.png' });
    assert.equal(missing.status, 400);
    assert.equal((await missing.json()).code, 'IMAGE_INVALID');
  });

  await withServer({ imageLimits: { maxImageBytes: 4 }, imageOutput: JSON.stringify(imageRaw) }, async (base) => {
    const response = await postJson(base, {
      kind: 'image', filename: 'a.png', image: { data: Buffer.from('12345').toString('base64'), mediaType: 'image/png' },
    });
    assert.equal(response.status, 413);
    assert.equal((await response.json()).code, 'IMAGE_TOO_LARGE');
  });

  await withServer({
    imageOutput: JSON.stringify(imageRaw),
    saveImageError: Object.assign(new Error('bad image'), { attachmentError: true }),
  }, async (base) => {
    const response = await postJson(base, {
      kind: 'image', filename: 'a.png', image: { data: Buffer.from('123').toString('base64'), mediaType: 'image/png' },
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).code, 'IMAGE_INVALID');
  });
});

test('handler returns MODEL_NO_VISION as non-retryable before reading the image with a text-only model', async () => {
  await withServer({ inputModalities: ['text'], imageOutput: JSON.stringify(imageRaw) }, async (base, ctx) => {
    const response = await postJson(base, {
      kind: 'image', filename: 'a.png', image: { data: Buffer.from('123').toString('base64'), mediaType: 'image/png' },
    });
    assert.equal(response.status, 422);
    const body = await response.json();
    assert.equal(body.code, 'MODEL_NO_VISION');
    assert.equal(body.retryable, false);
    assert.equal(ctx.captured.request, null);
    assert.equal(ctx.captured.savedImages.length, 1);
  });
});
