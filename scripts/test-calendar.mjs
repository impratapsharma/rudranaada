import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const code=read('lib/calendar.ts');
const js=process.env.LOCAL_STRIP ? (await import('node:module')).stripTypeScriptTypes(code)
  : (await import('typescript')).default.transpile(code,{module:99,target:9});
const {calendar,first,period,burstSlots,resume,isSlot,isReferenceSlot}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const anchor=Date.parse('2026-12-25T02:30:00Z');
assert.equal(first,anchor);
assert.equal(period,172800000);
const allSlots=[first,first+period,...burstSlots,resume,resume+period];
assert.equal(burstSlots.length,16);
assert.equal(new Set(burstSlots).size,16);
const examples=allSlots.map((t,i)=>({slug:String(i),publishedAt:new Date(t).toISOString()}));
for(let i=0;i<examples.length;i++){
  const t=allSlots[i];
  assert.equal(calendar(examples,t-1).live.length,i);
  assert.equal(calendar(examples,t).live[0].slug,String(i));
  assert.equal(calendar(examples,t).status.dueSlug,String(i));
  assert.equal(calendar(examples,t).status.readySlots,examples.length-i-1);
  if(i<allSlots.length-1)assert.equal(calendar(examples,allSlots[i+1]-1).live.length,i+1);
}
assert.equal(calendar(examples,Date.parse('2027-01-01T08:00:00+05:30')).status.nextAt,'2027-01-01T12:30:00.000Z');
assert.equal(calendar([],first).status.missing,true);
assert.equal(calendar(examples.slice(1),first-1).status.readySlots,0);
assert.equal(calendar(examples.filter(a=>a.slug!=='3'),allSlots[3]).status.missing,true);
const index=read('lib/editions.ts');
const names=index.match(/export const editions:Article\[\]=\[([^\]]*)\]/)[1].split(',').map(x=>x.trim()).filter(Boolean);
assert.ok(names.length);
const slugs=new Set();
const times=new Set();
const words=s=>s.trim().split(/\s+/u).length;
const entries=[];
for (const name of names){
  const line=index.split('\n').find(x=>x.startsWith('import {'+name+'} from '));
  const file=line.match(/from '\.\/([a-z0-9-]+-article)'/)[1];
  const a=JSON.parse(read('lib/'+file+'.ts').split(':Article=')[1].trim().replace(/;$/,''));
  const t=Date.parse(a.publishedAt),slug=a.slug;
  assert.ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)&&!slugs.has(slug),slug);
  assert.ok(isSlot(t) && !times.has(t),a.publishedAt);
  assert.ok(a.author==='Pratap Sharma'&&a.title&&a.description&&a.seoTitle,slug);
  assert.ok(a.sources.filter(s=>s.href?.startsWith('https://')).length>=2&&a.relatedLinks.length>=2,slug);
  const images=[a.featuredImage,...a.body.map(s=>s.image).filter(Boolean)];
  const manifest=JSON.parse(read('data/article-visuals/'+slug+'.json'));
  const reference=isReferenceSlot(t);
  if(reference){
    assert.equal(manifest.layout,'reference-guide');
    assert.ok(words(a.body.flatMap(s=>s.paragraphs).join(' '))>=350,slug+' content floor');
    assert.ok(a.body.length>=4&&a.body.every(s=>s.paragraphs.length>0),slug);
    assert.ok(images.length>=1&&images.every(i=>i.alt&&i.caption));
  }else{
    assert.ok(a.quickAnswer&&a.keyTakeaways.length>=3&&a.keyTakeaways.length<=5,slug);
    assert.equal(a.faq.length,7);
    for(const f of a.faq)assert.ok(words(f.answer)>=40&&words(f.answer)<=100,f.question+' '+words(f.answer));
    const wc=words([...a.body.flatMap(s=>s.paragraphs),...a.faq.map(f=>f.answer)].join(' '));
    assert.ok(wc>=1800&&wc<=2800,slug+' '+wc);
    assert.ok(images.length>=3&&images.every(i=>i.alt&&i.caption));
  }
  assert.deepEqual(manifest.images.map(i=>i.src),images.map(i=>i.src));
  assert.ok(images.every(i=>fs.statSync('public'+i.src).size>=2000));
  entries.push(a); times.add(t); slugs.add(slug);
  assert.equal(calendar([a],t-1).live.length,0);
  assert.equal(calendar([a],t).live[0].slug,slug);
}
for(const slot of burstSlots)assert.ok(times.has(slot),'Unfilled sprint slot '+new Date(slot).toISOString());
for (const file of ['app/page.tsx','app/articles/page.tsx','app/articles/[slug]/page.tsx','app/authors/pratap/page.tsx','app/sitemap.ts','app/feed.xml/route.ts']){
  const src=read(file);
  assert.match(src,/force-dynamic/);
  assert.match(src,/publishedArticles\(\)/);
}
console.log('Calendar checks passed',calendar(entries,Date.now()).status);
