/** Host half: exposes one authenticated, same-origin analysis endpoint. */

import {
  analyzeDocument,
  analyzeImageDocument,
  DocInsightError,
  MAX_INPUT_CHARS,
} from './analysis.js';

export const name = 'reading-lens';
export const inject = ['llm', 'webServer', 'agentDefaultModel', 'attachments'];

export const ANALYZE_PATH = '/api/reading-lens/analyze';
// A 15 MB image becomes about 20 MB of base64 inside JSON, plus envelope.
const MAX_BODY_BYTES = 24 * 1024 * 1024;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const SUPPORTED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function sendJson(res, status, payload) {
  if (res.writableEnded || res.destroyed) return;
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': String(body.length),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (origin === undefined) return true;
  try {
    return new URL(origin).host.toLowerCase() === String(req.headers.host ?? '').toLowerCase();
  } catch {
    return false;
  }
}

async function readJsonBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) {
      throw new DocInsightError('BODY_TOO_LARGE', '请求内容过大，请缩小文件或缩短文档后再试。', 413, false);
    }
    chunks.push(buffer);
  }
  let payload;
  try {
    payload = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new DocInsightError('BAD_REQUEST', '请求内容不是有效的 JSON。', 400, false);
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new DocInsightError('BAD_REQUEST', '请求格式不正确。', 400, false);
  }
  return payload;
}

/**
 * Build the HTTP handler separately so it stays easy to exercise without a
 * live Loader or model provider.
 */
export function createAnalysisHandler(ctx, options = {}) {
  const maxInputChars = options.maxInputChars ?? MAX_INPUT_CHARS;
  const timeoutMs = options.timeoutMs;

  return async function analysisHandler(req, res) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      sendJson(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED', error: '仅支持 POST 请求。', retryable: false });
      return;
    }
    if (!sameOrigin(req)) {
      sendJson(res, 403, { ok: false, code: 'ORIGIN', error: '请求来源不受信任。', retryable: false });
      return;
    }
    const contentType = String(req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      sendJson(res, 415, { ok: false, code: 'CONTENT_TYPE', error: '请以 JSON 发送待分析的文档。', retryable: false });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(req);
    } catch (error) {
      if (error instanceof DocInsightError) {
        sendJson(res, error.status, { ok: false, code: error.code, error: error.message, retryable: error.retryable });
      } else {
        console.error('[reading-lens] failed to read request:', error?.name ?? 'Error');
        sendJson(res, 400, { ok: false, code: 'BAD_REQUEST', error: '请求内容无法读取。', retryable: false });
      }
      return;
    }

    const text = typeof payload.text === 'string' ? payload.text : '';
    const fileName = typeof payload.filename === 'string' ? payload.filename : '';
    const imageRequested = payload.kind === 'image';
    const image = imageRequested && payload.image && typeof payload.image === 'object'
      ? payload.image
      : null;
    const controller = new AbortController();
    const onClose = () => {
      if (!res.writableEnded) controller.abort(new DOMException('Client disconnected.', 'AbortError'));
    };
    res.on('close', onClose);

    try {
      if (imageRequested) {
        if (image === null) throw new DocInsightError('IMAGE_INVALID', '没有收到图片数据，请重新选择图片。', 400, false);
        const mediaType = typeof image.mediaType === 'string' ? image.mediaType.toLowerCase() : '';
        if (!SUPPORTED_IMAGE_TYPES.has(mediaType)) {
          throw new DocInsightError('IMAGE_UNSUPPORTED', '图片格式不受支持。请使用 PNG、JPG 或 WebP 图片。', 415, false);
        }
        const encoded = typeof image.data === 'string' ? image.data : '';
        if (!encoded) throw new DocInsightError('IMAGE_INVALID', '没有收到图片数据，请重新选择图片。', 400, false);
        const bytes = Buffer.from(encoded, 'base64');
        if (bytes.length === 0) throw new DocInsightError('IMAGE_INVALID', '没有收到图片数据，请重新选择图片。', 400, false);
        const hostLimit = Number(ctx.attachments?.imageLimits?.maxImageBytes);
        const limit = Math.min(MAX_IMAGE_BYTES, Number.isFinite(hostLimit) && hostLimit > 0 ? hostLimit : MAX_IMAGE_BYTES);
        if (bytes.length > limit) {
          throw new DocInsightError(
            'IMAGE_TOO_LARGE',
            `图片超过支持的 ${Math.floor(limit / (1024 * 1024))} MB 上限，请缩小后再试。`,
            413,
            false,
          );
        }

        let ref;
        try {
          ref = await ctx.attachments.saveImage({
            data: new Uint8Array(bytes),
            mediaType,
            name: fileName || 'image',
          });
        } catch (error) {
          if (ctx.attachments?.isAttachmentError?.(error)) {
            throw new DocInsightError('IMAGE_INVALID', '无法读取这张图片。请确认它是有效的 PNG、JPG 或 WebP 图片。', 400, false);
          }
          throw error;
        }
        const { result, meta } = await analyzeImageDocument(ctx, ref, {
          fileName,
          maxInputChars,
          timeoutMs,
          signal: controller.signal,
        });
        sendJson(res, 200, {
          ok: true,
          result,
          meta: {
            ...meta,
            source: 'image',
            image: { width: ref.width, height: ref.height, mediaType: ref.mediaType },
          },
        });
        return;
      }

      const { result, meta } = await analyzeDocument(ctx, text, {
        fileName,
        maxInputChars,
        timeoutMs,
        signal: controller.signal,
      });
      sendJson(res, 200, { ok: true, result, meta });
    } catch (error) {
      if (res.destroyed || res.writableEnded || controller.signal.aborted) return;
      if (error instanceof DocInsightError) {
        sendJson(res, error.status, {
          ok: false,
          code: error.code,
          error: error.message,
          retryable: error.retryable,
        });
        return;
      }
      const safeName = error?.name === 'Error' ? 'Error' : String(error?.name ?? 'Error');
      console.error(`[reading-lens] unexpected analysis failure: ${safeName}`);
      sendJson(res, 500, {
        ok: false,
        code: 'INTERNAL',
        error: '分析服务出现意外错误，请稍后重试。',
        retryable: true,
      });
    } finally {
      res.off('close', onClose);
    }
  };
}

/** Register the authenticated analysis route for the lifetime of this plugin. */
export function apply(ctx, config = {}) {
  const maxInputChars = Number.isInteger(config?.maxInputChars) ? config.maxInputChars : MAX_INPUT_CHARS;
  const timeoutMs = Number.isFinite(config?.timeoutMs) ? config.timeoutMs : undefined;
  const handler = createAnalysisHandler(ctx, { maxInputChars, timeoutMs });
  ctx.effect(
    () => ctx.webServer.register({
      kind: 'exact',
      path: ANALYZE_PATH,
      auth: 'required',
      handler,
    }),
    'reading-lens: authenticated analysis endpoint',
  );
}
