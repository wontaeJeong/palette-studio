const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
const core=require('../data/handoff-core.js'),concepts=require('../data/design-concepts.js');
const palettes=require('../data/palettes.json'),fonts=require('../data/fonts.json');
for(const c of concepts.concepts) for(const scope of ['both','light-only','dark-only']) {
 const config=core.normalize({scope,fonts:{body:'noto-serif-kr',code:'d2coding',source:'local-only'},designSelection:{set:'studio',concept:c.id,motion:'none'}},palettes,fonts,[]);
 assert(core.checklist(config).includes(c.name),'QA contains selected concept '+c.id);
 assert(core.designMD(config,palettes,fonts).includes(c.principles.layout));
 assert(core.agentTask(config,palettes).includes(c.principles.interaction));
 assert.equal(core.profile(config,palettes).fonts.body,'noto-serif-kr');
 assert.equal(core.profile(config,palettes).fonts.code,'d2coding');
 const css=core.styleCSS(config,palettes);
 assert.equal((css.match(/\/\* Concept:/g)||[]).length,1,'one selected concept in standalone CSS');
 const theme=core.themeCSS(config,palettes);
 if(scope!=='both') assert(!theme.includes('[data-theme="'+(scope==='dark-only'?'light':'dark')+'"]'));
 const lib=core.libraryFiles({...config,uiLibrary:'radix'},palettes);
 const selection=JSON.parse(lib['library-theme.ts'].match(/export const selection = ([\s\S]*?) as const;/)[1]);
 assert.equal(selection.motion,'none','motion survives exported library boundary');
}
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'palette-concept-export-'));
try {
 const config=core.normalize({fonts:{source:'system'},designSelection:{set:'studio',concept:'blueprint',motion:'none'}},palettes,fonts,[]);
 const input=path.join(tmp,'config.json'),out=path.join(tmp,'out');fs.writeFileSync(input,JSON.stringify(config));
 const args=[path.resolve(__dirname,'create-design-handoff.cjs'),'--config',input,'--out',out];
 cp.execFileSync(process.execPath,args);
 assert.equal(fs.readFileSync(path.join(out,'selected-style.css'),'utf8'),core.styleCSS(config,palettes));
 const before=fs.readdirSync(out).filter(f=>fs.statSync(path.join(out,f)).isFile()).map(f=>[f,fs.statSync(path.join(out,f)).mtimeMs,fs.readFileSync(path.join(out,f),'utf8')]);
 cp.execFileSync(process.execPath,[...args,'--check']);
 for(const [f,mtime,body]of before){assert.equal(fs.statSync(path.join(out,f)).mtimeMs,mtime);assert.equal(fs.readFileSync(path.join(out,f),'utf8'),body);}
} finally {fs.rmSync(tmp,{recursive:true,force:true});}
console.log('PASS: selected concept QA/design/task, all scopes, font independence, library motion, CLI parity and nonmutating --check');
