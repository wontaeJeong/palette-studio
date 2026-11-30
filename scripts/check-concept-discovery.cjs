// Real offline selection: filters must never mutate saved project choices or interrupt typing.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const entry of ['index.html','catalog.html','START-HERE.html']) {
   const page=await browser.newPage({viewport:{width:1440,height:1000}});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.route(/^https?:/,r=>r.abort());
   await page.goto(pathToFileURL(path.resolve(__dirname,'..',entry)).href);
   assert.equal(await page.locator('#concept-search').count(),1,'concept discovery offers a search control');
   assert.equal(await page.locator('[data-choose-concept]').count(),24);
   const initial=await page.evaluate(()=>PaletteCatalog.getConfig());
   const search=page.locator('#concept-search');
   await search.fill('S');await search.pressSequentially('WISS');
   assert(await search.evaluate(e=>e===document.activeElement&&e.selectionStart===5));
   assert.equal(await page.locator('[data-choose-concept]').count(),1);
   await page.locator('[data-choose-concept="swiss"]').focus();await page.keyboard.press('Enter');
   assert(await page.locator('[data-choose-concept="swiss"]').evaluate(e=>e===document.activeElement));
   const chosen=await page.evaluate(()=>PaletteCatalog.getConfig());
   initial.designSelection.concept='swiss';assert.deepEqual(chosen,initial,'concept selection preserves every independent choice');
   await search.fill('');await page.locator('#concept-group').selectOption('material');
   assert.equal(await page.locator('[data-choose-concept]').count(),4);
   assert((await page.locator('#concept-current').innerText()).includes('Swiss'));
   assert.equal((await page.evaluate(()=>PaletteCatalog.getConfig())).designSelection.concept,'swiss');
   await search.fill('<script>"&');
   assert.equal(await page.locator('[data-choose-concept]').count(),0);
   assert(await page.locator('#concept-empty').isVisible());
   await page.locator('#concept-reset').click();
   assert.equal(await page.locator('[data-choose-concept]').count(),24);
   assert.equal(await search.inputValue(),'');
   await search.fill('벤토');
   await page.locator('[data-choose-concept="bento"]').click();
   const url=page.url();assert(!new URL(url).searchParams.has('concept-search'));
   await page.reload();
   assert.equal((await page.evaluate(()=>PaletteCatalog.getConfig())).designSelection.concept,'bento');
   assert.equal(await search.inputValue(),'');
   await page.setViewportSize({width:390,height:844});
   await search.fill('클레이');await page.locator('[data-choose-concept="clay"]').focus();await page.keyboard.press('Enter');
   assert.equal((await page.evaluate(()=>PaletteCatalog.getConfig())).designSelection.concept,'clay');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);await page.close();
  }
  console.log('PASS: offline concept search, categories, focus/caret, preserved selections, restore, no results and mobile keyboard');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
