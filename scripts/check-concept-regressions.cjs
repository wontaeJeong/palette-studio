// Final review regressions: initiating control focus, selection guidance and bounded material layers.
const assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true}),failures=[];
 const report=message=>{failures.push(message);console.error(message);};
 try {
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route(/^https?:/,r=>r.abort());
  await page.goto(pathToFileURL(path.resolve(__dirname,'../catalog.html')).href);
  const select=page.locator('#catalog-concept');await select.focus();await select.selectOption('swiss');
  if(!await select.evaluate(el=>el===document.activeElement))report('compact selector must keep keyboard focus after selecting Swiss');
  await select.focus();await select.selectOption('glass');
  if(!await select.evaluate(el=>el===document.activeElement))report('compact selector must keep focus across repeated changes');
  await page.locator('.concept-guidance summary').click();
  const guidance=await page.locator('#concept-description').innerText();
  const cautions=await page.evaluate(()=>PaletteDesignConcepts.get('glass').avoid);
  if(!cautions.every(text=>guidance.includes(text)))report('expanded selection guidance must explain the selected concept cautions');
  await page.goto(process.env.PALETTE_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:1000});
   if(width===390&&await page.locator('#toggle-preview').getAttribute('aria-expanded')!=='true')await page.locator('#toggle-preview').click();
   for(const library of ['base-ui','radix','react-aria','mui','mantine'])for(const concept of ['glass','y2k']){
    await page.evaluate(({library,concept})=>{const c=PaletteCatalog.getConfig();PaletteCatalog.update({uiLibrary:library,fonts:{source:'system'},designSelection:{...c.designSelection,concept,motion:'none'}});},{library,concept});
    for(const mode of ['light','dark']){
     if(width===390)await page.locator('#preview-mode').selectOption(mode);
     const pane=page.locator('.library-preview-pane[data-theme="'+mode+'"]'),portal=page.locator('[data-library-portal="'+library+'"][data-theme="'+mode+'"]');
     for(const kind of ['dialog','popover','toast']){
      await pane.locator('[data-library-trigger="'+kind+'"]').click();
      const component=portal.locator('[data-library-component="'+kind+'"]').first();await component.waitFor({state:'visible'});
      const dimensions=await component.evaluate(el=>{
       const surface=el.closest('.ps-surface,.ps-toast')||el,css=getComputedStyle(surface),pseudo=getComputedStyle(surface,'::before');
       const rect=surface.getBoundingClientRect();
       return {decorated:!['none','normal',''].includes(pseudo.content),width:surface.clientWidth,height:surface.clientHeight,pseudoWidth:parseFloat(pseudo.width),pseudoHeight:parseFloat(pseudo.height),position:css.position,fixedDialog:surface.classList.contains('ps-dialog'),left:rect.left,right:rect.right};
      });
      const label=[width,library,concept,mode,kind].join(' ');
      if(dimensions.decorated&&(dimensions.pseudoWidth>dimensions.width+1||dimensions.pseudoHeight>dimensions.height+1))report(label+' material layer escapes its surface: '+JSON.stringify(dimensions));
      if(dimensions.fixedDialog&&dimensions.position!=='fixed')report(label+' must preserve library fixed positioning');
      if(dimensions.left< -1||dimensions.right>width+1)report(label+' surface must stay within the viewport');
      if(kind==='toast')await portal.locator('[data-library-dismiss="toast"]').first().click();
      else if(kind==='popover')await component.getByRole('button',{name:'닫기',exact:true}).click();
      else await page.keyboard.press('Escape');
      await component.waitFor({state:'hidden'});
     }
    }
   }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
  console.log('PASS: compact selector focus, selected cautions, bounded Glass/Y2K dialog/popover/toast layers in five libraries and both modes at desktop/mobile');
 }finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
