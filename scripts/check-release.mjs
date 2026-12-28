import assert from 'node:assert/strict';
import fs from 'node:fs';
import {calendar} from '../lib/calendar.ts';
const base='https://rudranaada.com';
const index=fs.readFileSync('lib/editions.ts','utf8');
const names=index.match(/export const editions:Article\[\]=\[([^\]]*)\]/)[1].split(',').map(x=>x.trim()).filter(Boolean);
const entries=names.map(name=>{
  const line=index.split('\n').find(x=>x.startsWith('import {'+name+'} from '));
  const f=line.match(/from '\.\/([a-z0-9-]+-article)'/)[1];
  return JSON.parse(fs.readFileSync('lib/'+f+'.ts','utf8').split(':Article=')[1].trim().replace(/;$/,''));
});
async function get(path){
  const r=await fetch(base+path,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(20000)});
  assert.equal(r.status,200,path+' HTTP '+r.status);
  return r;
}
async function check(){
  const s=await (await get('/api/publication-status')).json();
  console.log(s);
  const checked=Date.parse(s.checkedAt);
  assert.ok(Math.abs(checked-Date.now())<300000,'stale production response');
  const expected=calendar(entries,checked);
  for(const k of ['dueAt','dueSlug','missing','nextAt','readySlots','firstUnfilled'])assert.equal(s[k],expected.status[k],k+' differs from deployed queue');
  assert.equal(s.missing,false,'Missing scheduled release');
  const due=expected.live.find(a=>a.slug===s.dueSlug);
  assert.ok(due,'Due article not present in GitHub');
  // Check every release in the most recent 36 hours plus the latest due slot.
  const targets=expected.live.filter(a=>Date.parse(a.publishedAt)>=checked-36*3600000||a.slug===s.dueSlug);
  const listings=await Promise.all(['/articles','/feed.xml','/sitemap.xml','/authors/pratap'].map(async p=>({p,html:await(await get(p)).text()})));
  const home=await(await get('/')).text();
  assert.ok(home.includes('/articles/'+due.slug),'Homepage missing latest release');
  for(const a of targets){
    const slug=a.slug,path='/articles/'+slug;
    const html=await (await get(path)).text();
    for(const token of ['<h1','rel="canonical"','<title>','name="description"','og:image','twitter:image',base+path,'Pratap Sharma','articleFeaturedImage','editionNotes','internalJourney'])assert.ok(html.includes(token),slug+' '+token+' missing');
    for(const {p,html} of listings)assert.ok(html.includes(path),p+' missing '+path);
    const manifest=JSON.parse(fs.readFileSync('data/article-visuals/'+slug+'.json','utf8'));
    const reference=manifest.layout==='reference-guide';
    assert.ok(manifest.images.length>=(reference?1:3));
    if(!reference)assert.ok(html.includes('articleInlineImage'),slug+' inline image missing');
    await Promise.all(manifest.images.map(async img=>{
      assert.ok(html.includes(img.file)&&img.src.startsWith('/images/articles/'+slug+'/'));
      const r=await get(img.src);
      assert.match(r.headers.get('content-type'),/^image\//);
      assert.ok((await r.arrayBuffer()).byteLength>=2000);
    }));
    console.log('Verified',base+path);
  }
  assert.ok(s.readySlots>=2,'Less than two upcoming articles ready. Refill before '+s.firstUnfilled);
}
for(let i=0;i<3;i++){
 try{await check();break}
 catch(e){if(i===2)throw e;console.error(e.message);await new Promise(r=>setTimeout(r,30000))}
}
