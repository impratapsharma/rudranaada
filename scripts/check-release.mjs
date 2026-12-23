import assert from 'node:assert/strict';
import fs from 'node:fs';
const base='https://rudranaada.com';
const anchor=Date.parse('2026-12-25T08:00:00+05:30'),interval=172800000;
const current=anchor+Math.floor((Date.now()-anchor)/interval)*interval;
async function get(path){
  const r=await fetch(base+path,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(20000)});
  assert.equal(r.status,200,path+' HTTP '+r.status);
  return r;
}
async function check(){
  const s=await (await get('/api/publication-status')).json();
  console.log(s);
  assert.ok(Math.abs(Date.parse(s.checkedAt)-Date.now())<300000,'stale production response');
  assert.equal(Date.parse(s.nextAt),current+interval);
  assert.equal(s.missing,false,'Missing scheduled release');
  let slug='bhagavad-gita-9-26-patram-pushpam-phalam-toyam';
  if(current>=anchor){
    assert.equal(Date.parse(s.dueAt),current);
    const sources=fs.readdirSync('lib').filter(x=>x.endsWith('-article.ts')).map(x=>fs.readFileSync('lib/'+x,'utf8'));
    const match=sources.find(src=>src.includes(new Date(current+19800000).toISOString().slice(0,10)+'T08:00:00+05:30'));
    assert.ok(match,'No article in GitHub for this slot');
    slug=JSON.parse(match.split(':Article=')[1].trim().replace(/;$/,'')).slug;
    assert.equal(s.dueSlug,slug);
  }
  assert.match(slug,/^[a-z0-9-]+$/);
  const path='/articles/'+slug;
  const html=await (await get(path)).text();
  for(const token of ['<h1','rel="canonical"','<title>','name="description"','og:image','twitter:image',base+path,'Pratap Sharma','articleFeaturedImage','articleInlineImage','articleSources','articleFaq','internalJourney'])assert.ok(html.includes(token),token+' missing');
  assert.ok((html.match(/<summary[ >]/g)||[]).length>=7,'FAQ incomplete');
  if(current>=anchor)assert.ok(html.includes(new Date(current).toISOString().slice(0,10)),'Date mismatch');
  await Promise.all(['/articles','/feed.xml','/sitemap.xml','/authors/pratap','/'].map(async p=>assert.ok((await (await get(p)).text()).includes(path),p+' missing article')));
  const manifest=JSON.parse(fs.readFileSync('data/article-visuals/'+slug+'.json','utf8'));
  assert.ok(manifest.images.length>=3);
  await Promise.all(manifest.images.map(async img=>{
    assert.ok(html.includes(img.file)&&img.src.startsWith('/images/articles/'+slug+'/'));
    const r=await get(img.src);
    assert.match(r.headers.get('content-type'),/^image\//);
    assert.ok((await r.arrayBuffer()).byteLength>=2000);
  }));
  console.log('Verified',base+path);
  assert.ok(s.readySlots>=2,'Less than two upcoming articles ready. Refill before '+s.firstUnfilled);
}
for(let i=0;i<3;i++){
 try{await check();break}
 catch(e){if(i===2)throw e;console.error(e.message);await new Promise(r=>setTimeout(r,30000))}
}
