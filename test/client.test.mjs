import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8');

function loadClient() {
  let definition;
  const sandbox = {
    console,
    window: { __ModuleLoader__: { load(value) { definition = value; } } },
  };
  vm.createContext(sandbox);
  vm.runInContext(source.replace('const DICTS = {', 'const DICTS = globalThis.__DICTS = {'), sandbox);
  assert.equal(definition.id, '@local/reading-lens');
  const plugin = definition.factory(() => ({ createElement() {} }));
  return { plugin, dicts: sandbox.__DICTS };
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
  ]) {
    for (const match of source.matchAll(expression)) used.add(match[1]);
  }
  for (const match of source.matchAll(
    /(?:NO_MODEL|TIMEOUT|MODEL_AUTH|MODEL_QUOTA|MODEL_BUSY|MODEL_TRUNCATED|MODEL_BAD_JSON|MODEL_INCOMPLETE|MODEL_ABORTED|MODEL_ERROR|INTERNAL|EMPTY_INPUT|INPUT_TOO_LONG|BODY_TOO_LARGE|BAD_REQUEST|CONTENT_TYPE|ORIGIN|METHOD_NOT_ALLOWED): '([^']+)'/g,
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
