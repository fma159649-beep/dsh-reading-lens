import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8');

function loadClient() {
  let definition;
  const sandbox = {
    console,
    TextDecoder,
    Blob,
    Response,
    DecompressionStream,
    window: { __ModuleLoader__: { load(value) { definition = value; } }, btoa },
  };
  vm.createContext(sandbox);
  const instrumented = source
    .replace('const DICTS = {', 'const DICTS = globalThis.__DICTS = {')
    .replace(
      "    return {\n      inject: ['slots', 'locale'],",
      "    globalThis.__HELPERS = { classifyDroppedFile, extractZipEntry, extractDocxText, bytesToBase64 };\n    return {\n      inject: ['slots', 'locale'],",
    );
  vm.runInContext(instrumented, sandbox);
  assert.equal(definition.id, '@local/reading-lens');
  const plugin = definition.factory(() => ({ createElement() {} }));
  return { plugin, dicts: sandbox.__DICTS, helpers: sandbox.__HELPERS };
}

test('client module registers both DSH slots and passes the expected locale keys', () => {
  const { plugin, dicts } = loadClient();
  assert.deepEqual(Array.from(plugin.inject), ['slots', 'locale']);
  assert.equal(typeof plugin.apply, 'function');
  assert.equal(dicts.zh['nav.label'], '阅见 · 阅读分析');
  assert.deepEqual(
    Object.keys(dicts.zh).sort(),
    Object.keys(dicts.en).sort(),
    'zh and en dictionaries should have identical keys',
  );

  const used = new Set([...source.matchAll(/\bt\('([^']+)'/g)].map((match) => match[1]));
  for (const expression of [
    /'((?:feature|genre)\.[^']+)'/g,
    /'(difficulty\.[1-5])'/g,
    /'((?:analysis\.hint)\.[^']+)'/g,
    /'((?:loading\.(?:image)?Hint)[1-3])'/g,
    /'((?:analysis\.original(?:Image)?(?:Hint)?|analysis\.transcriptionNote))'/g,
  ]) {
    for (const match of source.matchAll(expression)) used.add(match[1]);
  }
  for (const match of source.matchAll(
    /(?:NO_MODEL|TIMEOUT|MODEL_AUTH|MODEL_QUOTA|MODEL_BUSY|MODEL_TRUNCATED|MODEL_BAD_JSON|MODEL_INCOMPLETE|MODEL_ABORTED|MODEL_ERROR|INTERNAL|EMPTY_INPUT|INPUT_TOO_LONG|BODY_TOO_LARGE|BAD_REQUEST|CONTENT_TYPE|ORIGIN|METHOD_NOT_ALLOWED|MODEL_NO_VISION|IMAGE_UNSUPPORTED|IMAGE_INVALID|IMAGE_TOO_LARGE): '([^']+)'/g,
  )) used.add(match[1]);

  for (const locale of ['zh', 'en']) {
    const missing = [...used].filter((key) => !(key in dicts[locale]));
    assert.deepEqual(missing, [], `${locale} is missing t() keys`);
  }
});

test('client source keeps the theme-token discipline and never imports another UI package', () => {
  assert.doesNotMatch(source, /@deepseek-ai\/dsh-client-ui-primitives/);
  assert.doesNotMatch(source, /document\.body\.appendChild|document\.head\.appendChild/);
  // Literal colors belong to artwork, not to the panel stylesheet.
  const cssBlock = source.slice(source.indexOf('const CSS = `'), source.indexOf('`;\n\n    function cx'));
  assert.doesNotMatch(cssBlock, /#[0-9a-fA-F]{3,8}\b|rgba?\(/);
  assert.match(cssBlock, /@container rl-shell \(max-width: 920px\)/);
  assert.match(cssBlock, /\.rl-sr-only/);
});

test('client classifies Word, image, and text drops and rejects legacy .doc', () => {
  const { helpers, dicts } = loadClient();
  const t = (key, params = {}) => (dicts.zh[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '');
  assert.equal(helpers.classifyDroppedFile({ name: '课文.DOCX', type: '' }, t).kind, 'word');
  assert.equal(helpers.classifyDroppedFile({ name: '题目.png', type: '' }, t).mediaType, 'image/png');
  assert.equal(helpers.classifyDroppedFile({ name: 'photo.jpg', type: 'image/webp' }, t).mediaType, 'image/webp');
  assert.equal(helpers.classifyDroppedFile({ name: 'readme.md', type: '' }, t).kind, 'text');
  assert.throws(() => helpers.classifyDroppedFile({ name: 'old.doc', type: '' }, t), /旧版 \.doc/);
  assert.throws(() => helpers.classifyDroppedFile({ name: 'slides.pdf', type: 'application/pdf' }, t), /暂不支持/);
});

test('client ZIP reader extracts word/document.xml from the real DOCX fixture', async () => {
  const { helpers } = loadClient();
  const bytes = new Uint8Array(fs.readFileSync(new URL('../examples/Word-纸上的光.docx', import.meta.url)));
  const xmlBytes = await helpers.extractZipEntry(bytes, 'word/document.xml');
  assert.equal(typeof xmlBytes.length, 'number');
  assert.ok(xmlBytes.length > 1000);
  const xml = new TextDecoder('utf-8').decode(xmlBytes);
  assert.match(xml, /<w:document/);
  assert.match(xml, /纸上的光/);
  assert.match(xml, /请简要概括/);
  assert.equal(await helpers.extractZipEntry(bytes, 'word/missing.xml'), null);
});

test('client base64 encoder handles binary image bytes', () => {
  const { helpers } = loadClient();
  const bytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0xff, 0x00]);
  assert.equal(helpers.bytesToBase64(bytes), Buffer.from(bytes).toString('base64'));
});
