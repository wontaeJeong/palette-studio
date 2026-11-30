// Catches missing selectable styles, broken discovery and invalid export recommendations.
const assert = require('node:assert/strict');
const concepts = require('../data/design-concepts.js');
const designs = require('../data/design-catalog.js');
const core = require('../data/handoff-core.js');
const palettes = require('../data/palettes.json');
const fonts = require('../data/fonts.json');
const legacy = ['minimal','soft','editorial','compact','brutalist','glass','expressive','terminal','tactile'];
const added = ['swiss','bento','paper','typographic','gallery','bauhaus','geometric','clay','layered','industrial','blueprint','pixel','retro','deco','y2k'];
for (const id of [...legacy,...added]) {
  const config = core.normalize({designSelection:{set:'studio',concept:id}},palettes,fonts,[]);
  assert.equal(core.profile(config,palettes).designSelection.concept,id, id+' remains selectable and exportable');
}
assert.equal(concepts.concepts.length,24);
assert.equal(concepts.groups.length,6);
assert.deepEqual(concepts.search('  SWISS  ').map(c=>c.id),['swiss']);
assert.deepEqual(concepts.search('벤토').map(c=>c.id),['bento']);
assert.equal(concepts.search('없는검색어').length,0);
assert.equal(concepts.search('<script>"&').length,0);
assert.equal(concepts.search('   ').length,24);
assert.equal(concepts.search('','material').length,4);
assert.equal(concepts.search('bento','material').length,0);
for(const group of concepts.groups) assert(concepts.search('',group.id).length>0);
for(const id of [...legacy,...added]) {
  const c=concepts.get(id), r=c.recommended;
  assert(concepts.groups.some(g=>g.id===c.group));
  for(const pid of r.palettes) assert(palettes.palettes.some(p=>p.id===pid));
  assert(fonts.fonts.some(f=>f.id===r.body&&f.role==='body'));
  assert(fonts.fonts.some(f=>f.id===r.code&&f.role==='code'));
  assert(palettes.styles.some(s=>s.id===r.style));
  const brief=concepts.brief(id);
  for(const line of Object.values(c.principles)) assert(brief.includes(line));
  for(const ref of c.references) assert(brief.includes(ref.url));
  assert(concepts.checklist(id).some(s=>s.includes(c.name)));
  assert(!/--color-[\w-]+\s*:/.test(concepts.css(id)),'concept never changes semantic colors');
  assert(!/font-family\s*:/.test(concepts.css(id)),'explicit chosen fonts win');
}
for(const name of ['handoff-config','handoff-profile']) {
  const allowed=require('../data/'+name+'.schema.json').properties.designSelection.properties.concept.enum;
  for(const id of [...legacy,...added]) assert(allowed.includes(id),'schema accepts '+id);
}
assert.equal(designs.normalize({set:'editorial'}).concept,'editorial');
assert.equal(designs.normalize({set:'studio'}).concept,'minimal');
assert.throws(()=>designs.normalize({set:'studio',concept:'no-such-concept'}),/Invalid.*concept/);
console.log('PASS: 24 selectable/exportable concepts, bilingual discovery, scope-safe CSS, recommendations and schemas');
