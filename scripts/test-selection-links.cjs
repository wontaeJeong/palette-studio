const assert = require('node:assert/strict');
const { test, before, after } = require('node:test');
const path = require('node:path');
const { chromium } = require('playwright');
const { createStudioServer } = require('./serve-studio.cjs');

let browser, server, origin;
before(async () => {
  server = createStudioServer({ directory: path.join(__dirname, '..') });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function waitForPalette(page, expected) {
  await page.waitForFunction(palette =>
    (window.PaletteAgentHandoff || window.PaletteCatalog).getConfig().palette === palette,
    expected, { timeout: 5000 });
}

for (const entry of ['index', 'catalog', 'handoff']) {
  const editor = entry === 'handoff' ? '#ah-palette' : '#catalog-palette';
  const config = page => page.evaluate(() =>
    (window.PaletteAgentHandoff || window.PaletteCatalog).getConfig());

  test(entry + ' keeps the last saved project when a broken link is opened', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    const url = origin + '/' + entry + '.html';
    await page.goto(url + '#project=Saved+Project&palette=warm-sage&scope=dark-only&fontSource=system');
    const saved = await config(page);
    await page.goto('about:blank');
    await page.goto(url + '#palette=missing');
    assert.deepEqual(await config(page), saved);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('palette-studio-handoff-v1')));
    assert.equal(stored.scope, 'dark-only');
    assert.equal(stored.project, 'Saved Project');
  });

  test(entry + ' restores shared links, Back and Forward in the open editor', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    const url = origin + '/' + entry + '.html';
    await page.goto(url + '#project=Saved+Project&palette=warm-sage&scope=dark-only&fontSource=system&mode=dark');
    const warm = await config(page);
    const shared = page.url();
    await page.selectOption(editor, 'navy-cyan');
    if (entry === 'index') await page.selectOption('#preview-mode', 'light');
    const navy = await config(page);
    await page.goto(shared);
    await waitForPalette(page, 'warm-sage');
    assert.deepEqual(await config(page), warm);
    if (entry === 'index') {
      assert.equal(await page.inputValue('#preview-mode'), 'dark');
      const exported = await page.evaluate(() => JSON.parse(PaletteWorkspace.outputs()['design-profile.json']));
      assert.deepEqual([exported.palette, exported.scope], ['warm-sage', 'dark-only']);
    }
    await page.goBack();
    await waitForPalette(page, 'navy-cyan');
    assert.deepEqual(await config(page), navy);
    if (entry === 'index') assert.equal(await page.inputValue('#preview-mode'), 'light');
    await page.goForward();
    await waitForPalette(page, 'warm-sage');
    assert.equal(await page.inputValue(editor), 'warm-sage');
    const anchor = entry === 'index' ? 'selection-panel' : entry === 'catalog' ? 'sets' : 'handoff-selection';
    await page.goto(url + '#' + anchor);
    assert.equal(new URL(page.url()).hash, '#' + anchor);
    assert.deepEqual(await config(page), warm);
  });
}

test('storage write failure leaves the current studio selection in the address bar', async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Storage unavailable', 'QuotaExceededError'); };
  });
  await page.goto(origin + '/index.html#palette=warm-sage&scope=dark-only&fontSource=system');
  await page.selectOption('#catalog-palette', 'navy-cyan');
  assert.equal(page.url(), await page.evaluate(() => window.PaletteWorkspace.shareURL()));
  await page.reload();
  assert.equal(await page.inputValue('#catalog-palette'), 'navy-cyan');
});

test('legacy handoff link retains palette and limits the existing app to dark colors', async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.goto(origin + '/handoff.html#target=existing-gate&palette=warm-sage&fontSource=system');
  const config = await page.evaluate(() => window.PaletteAgentHandoff.getConfig());
  assert.deepEqual([config.target, config.scope, config.palette], ['existing-app', 'dark-only', 'warm-sage']);
});

test('an open export dialog follows a new linked project after a local invalid draft', async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  const url = origin + '/index.html';
  await page.goto(url + '#project=First&fontSource=system');
  await page.click('#open-export');
  await page.fill('#project-name', 'Invalid!');
  assert(await page.isDisabled('#download-config'));
  await page.goto(url + '#project=Second');
  await page.waitForFunction(() => window.PaletteStudio.profile().project === 'Second');
  assert.equal(await page.inputValue('#project-name'), 'Second');
  assert(await page.isEnabled('#download-config'));
  await page.fill('#project-name', 'Project ');
  assert.equal(await page.inputValue('#project-name'), 'Project ');
});
