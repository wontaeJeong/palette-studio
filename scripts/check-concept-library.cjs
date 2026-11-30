const assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route(/^https?:/,r=>r.abort());
  await page.goto(process.env.PALETTE_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  const change=async(concept,uiLibrary)=>page.evaluate(({concept,uiLibrary})=>{const c=PaletteCatalog.getConfig();PaletteCatalog.update({uiLibrary,fonts:{source:'system'},designSelection:{...c.designSelection,concept,motion:'none'}});},{concept,uiLibrary});
  for(const library of ['base-ui','radix','react-aria','mui','mantine']){
   for(const concept of ['swiss','expressive','brutalist','glass','y2k']){
    await change(concept,library);
    const pane=page.locator('.library-preview-pane[data-theme="light"]');
    const portal=page.locator('[data-library-portal="'+library+'"][data-theme="light"]');
    assert.equal(await portal.getAttribute('data-ps-motion'),'none','portal receives motion selection');
    const button=pane.locator('[data-library-trigger="button"]');
    await button.focus();assert.notEqual(await button.evaluate(e=>getComputedStyle(e).outlineStyle),'none');
    await button.hover();await page.mouse.down();assert.equal(await button.evaluate(e=>getComputedStyle(e).transform),'none','motion none disables press translation');await page.mouse.up();
    await pane.locator('[data-library-trigger="dialog"]').click();
    const dialog=portal.locator('[data-library-component="dialog"]');await dialog.waitFor({state:'visible'});
    const surface=portal.locator('.ps-surface').first();
    const actual=await surface.evaluate(el=>{const s=getComputedStyle(el);return {top:s.borderTopWidth,left:s.borderTopLeftRadius,right:s.borderTopRightRadius,shadow:s.boxShadow,pseudo:getComputedStyle(el,'::before').display};});
    if(concept==='swiss')assert.equal(actual.top,'3px','shared Swiss recipe reaches actual library surface');
    if(concept==='expressive'){assert.equal(actual.left,'26px');assert.equal(actual.right,'8px');}
    if(concept==='brutalist'){assert.equal(actual.top,'2px');assert.notEqual(actual.shadow,'none');}
    if(['glass','y2k'].includes(concept)){
     await page.emulateMedia({reducedMotion:'reduce',forcedColors:'active'});
     assert.equal(await surface.evaluate(el=>getComputedStyle(el,'::before').display),'none');
     assert.equal(await surface.evaluate(el=>getComputedStyle(el).boxShadow),'none');
     await page.emulateMedia({reducedMotion:'no-preference',forcedColors:'none'});
    }
    await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
   }
  }
  assert.deepEqual(errors,[]);console.log('PASS: shared concepts in five real libraries, portal motion, press/focus, material and forced-color fallbacks');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
