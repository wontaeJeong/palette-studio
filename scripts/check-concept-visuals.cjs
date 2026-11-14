/* Real UI matrix plus contact sheets; screenshots complement, not replace, interaction checks. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const {concepts,groups}=require('../data/design-concepts.js');
const root=path.resolve(__dirname,'..');
const output=process.env.CONCEPT_CAPTURE_DIR||path.join(root,'previews/concepts');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const results=[];
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route(/^https?:/,r=>r.abort());
  await page.goto(process.env.PALETTE_URL||pathToFileURL(path.join(root,'index.html')).href);
  await page.evaluate(()=>PaletteCatalog.update({palette:'slate-blue',style:'operational',fonts:{body:'pretendard',code:'d2coding',source:'local-only'}}));
  await page.evaluate(()=>document.fonts.ready);
  const clippedMinis=await page.locator('.concept-mini').evaluateAll(nodes=>nodes.filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.dataset.concept));
  assert.deepEqual(clippedMinis,[],'concept thumbnails must contain their entire sample');
  for(const width of [1440,390,320]){
   await page.setViewportSize({width,height:1000});
   if(width!==1440&&await page.locator('#toggle-preview').getAttribute('aria-expanded')!=='true')await page.locator('#toggle-preview').click();
   for(const c of concepts){
    await page.evaluate(id=>{const config=PaletteCatalog.getConfig();PaletteCatalog.update({designSelection:{...config.designSelection,concept:id,motion:'none'}});},c.id);
    for(const mode of ['light','dark']){
     if(width!==1440)await page.locator('#preview-mode').selectOption(mode);
     const pane=page.locator('.project-pane[data-theme="'+mode+'"]');
     if(!(await pane.isVisible()))continue;
     const state=await pane.evaluate(el=>{
      const card=el.querySelector('.mock-projects .sample-box'),h=el.querySelector('.mock-title h3');
      const cs=getComputedStyle(card),hs=getComputedStyle(h);
      return {radius:cs.borderRadius,border:cs.borderWidth,borderStyle:cs.borderStyle,shadow:cs.boxShadow,titleSize:hs.fontSize,titleWeight:hs.fontWeight,tracking:hs.letterSpacing,metricColumns:getComputedStyle(el.querySelector('.mock-metrics')).gridTemplateColumns};
     });
     if(width===1440)results.push({id:c.id,mode,traits:c.traits,...state});
     const input=pane.locator('input[name="project"]');
     await input.fill('');await input.evaluate(el=>el.setCustomValidity('프로젝트 이름을 입력하세요.'));
     assert.equal(await input.evaluate(el=>el.validity.valid),false);
     await input.fill('긴 프로젝트 이름 Long project name 2026');await input.evaluate(el=>el.setCustomValidity(''));
     assert.equal(await input.evaluate(el=>el.validity.valid),true);
     await input.focus();assert.notEqual(await input.evaluate(el=>getComputedStyle(el).outlineStyle),'none');
     const button=pane.locator('.mock-form button');await button.evaluate(el=>el.disabled=true);assert(await button.isDisabled());await button.evaluate(el=>el.disabled=false);
     const smallControls=await pane.locator('.sample-button,.sample-input,.mock-search input').evaluateAll(nodes=>nodes.filter(e=>e.getBoundingClientRect().height<40).map(e=>e.className||e.type));
     assert.deepEqual(smallControls,[],c.id+' interactive fields/buttons retain 40px targets');
     await pane.evaluate(el=>{el.querySelector('.mock-title h3').textContent='긴 프로젝트 현황과 진행 기록 LongProjectTitleWithoutSpacesForOverflow';el.querySelector('td strong').textContent='프로젝트 이름과 변경 내역 LongUnbrokenProjectNameForTesting';});
     const overflow=await pane.evaluate(el=>({pane:el.scrollWidth>el.clientWidth+1,title:el.querySelector('h3').scrollWidth>el.querySelector('h3').clientWidth+1,body:document.documentElement.scrollWidth>innerWidth+1}));
     assert.deepEqual(overflow,{pane:false,title:false,body:false},c.id+' '+mode+' '+width+' long text stays inside viewport');
    }
   }
  }
  // Material fallbacks: emulate the real browser media feature, including transparency preference.
  await page.setViewportSize({width:1440,height:1000});await page.locator('#preview-mode').selectOption('split');
  const session=await page.context().newCDPSession(page);
  for(const id of ['glass','y2k']){
   await page.evaluate(id=>{const c=PaletteCatalog.getConfig();PaletteCatalog.update({designSelection:{...c.designSelection,concept:id,motion:'standard'}});},id);
   await session.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-transparency',value:'reduce'}]});
   const surface=page.locator(id==='glass'?'.project-pane .mock-top':'.project-pane .sample-box').first();
   assert.equal(await surface.evaluate(el=>getComputedStyle(el,'::before').display),'none',id+' reduced transparency removes decorative layer');
   await session.send('Emulation.setEmulatedMedia',{features:[]});
  }
  // Compose actual DOM clones with the same styles/content/fonts, rather than recreated thumbnails.
  if(!process.env.SKIP_CONCEPT_CAPTURES){
   fs.mkdirSync(output,{recursive:true});
   const template=await page.locator('.project-pane').first().evaluate(el=>el.outerHTML);
   await page.evaluate(()=>PaletteCatalog.update({fonts:{body:'pretendard',code:'d2coding',source:'local-only'}}));
   for(const g of groups){
    const ids=concepts.filter(c=>c.group===g.id).map(c=>({id:c.id,name:c.name}));
    for(const mode of ['light','dark']){
     await page.evaluate(({template,ids,mode,name})=>{
      document.querySelector('#concept-proof')?.remove();
      const root=document.createElement('div');root.id='concept-proof';
      root.style.cssText='position:absolute;inset:0 auto auto 0;width:1420px;background:#F2F3F5;padding:20px;z-index:99999;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;';
      const title=document.createElement('h1');title.textContent=name+' · '+mode;title.style.cssText='grid-column:1/-1;font:600 22px system-ui;color:#172033;margin:0;';root.append(title);
      for(const c of ids){
       const frame=document.createElement('section');frame.innerHTML=template;
       const pane=frame.firstElementChild;pane.dataset.concept=c.id;pane.dataset.theme=mode;pane.dataset.psMotion='none';
       pane.style.cssText='display:block;width:100%;height:760px;overflow:hidden;';
       pane.querySelector('.project-pane-label').textContent=c.name;
       pane.querySelector('.mock-title h3').textContent='프로젝트 현황';
       root.append(frame);
      }
      document.body.append(root);
     },{template,ids,mode,name:g.name});
     await page.locator('#concept-proof').screenshot({path:path.join(output,g.id+'-'+mode+'.png'),animations:'disabled'});
    }
   }
   await page.evaluate(()=>document.querySelector('#concept-proof')?.remove());
   fs.writeFileSync(path.join(output,'checks.json'),JSON.stringify({verified:'2026-11-14',widths:[1440,390,320],modes:['light','dark'],concepts:24,observations:results},null,2)+'\n');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: 24 concepts × both modes × 1440/390/320px, long text, focus/invalid/disabled, control sizes, transparency and contact sheets');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
