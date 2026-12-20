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

function fakeContext(output = successText) {
  return {
    agentDefaultModel: { currentSelection: () => ({ provider: 'fake', model: 'fake-model' }) },
    llm: {
      async prepareCall(config) {
        return {
          config,
          async *stream() {
            yield { type: 'text-delta', index: 0, text: output };
            yield { type: 'finish', reason: { kind: 'stop' } };
          },
        };
      },
    },
  };
}

async function withServer(options, run) {
  const handler = createAnalysisHandler(fakeContext(options.output), options);
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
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
