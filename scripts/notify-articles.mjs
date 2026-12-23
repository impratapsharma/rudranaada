// Only notify engines about recently published, public, canonical articles.
// Receipts show endpoint acceptance, never proof that a URL is indexed.
import fs from 'node:fs';
import assert from 'node:assert/strict';

const site='https://rudranaada.com';
const feedURL=site+'/feed.xml';
const hub='https://pubsubhubbub.appspot.com/';
const keyFile='7f3c8a5e9d4b2c1f6a0e8d7c5b4a3921.txt';
const key=keyFile.slice(0,-4);
const file='.search-receipts/accepted.json';
const receipts=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};
const now=Date.now();
const start=Math.max(Date.parse('2026-12-23T00:00:00+05:30'),now-14*86400000);
const failed=[];
let changed=false;

async function get(url){
  const response=await fetch(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(20000)});
  assert.equal(response.status,200,url+' unavailable');
  return response;
}
async function notify(url,options){
  const response=await fetch(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(25000),...options});
  assert.ok(response.ok,url+' HTTP '+response.status);
  return response.status;
}
function record(engine,items,status){
  for(const url of items)receipts[url]={...receipts[url],[engine]:status};
  changed=true;
  console.log(engine,'HTTP',status,items);
  if(engine==='bing'&&status===202)console.log('Bing accepted pending key validation');
}
const [rss,map,index]=await Promise.all([feedURL,site+'/sitemap.xml',site+'/articles'].map(async url=>(await get(url)).text()));
const items=[...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)];
assert.ok(items.length,'No feed entries');
const ready=new Set();
for(const [,item] of items){
  const url=item.match(/<link>([^<]+)<\/link>/)?.[1];
  const published=Date.parse(item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1]);
  assert.ok(Number.isFinite(published),'Invalid publication date');
  if(published<start||published>now)continue;
  try{
    assert.match(url,/^https:\/\/rudranaada\.com\/articles\/[a-z0-9-]+$/);
    assert.ok(map.includes('<loc>'+url+'</loc>')&&index.includes('href="'+new URL(url).pathname+'"'),url+' missing from public sitemap or index');
    if(receipts[url]?.bing&&receipts[url]?.websub)continue;
    const page=await get(url);
    const html=await page.text();
    assert.ok(html.includes('<h1')&&html.includes('rel="canonical" href="'+url+'"'),url+' has a canonical or content problem');
    assert.ok(!/noindex|\bnone\b/i.test(page.headers.get('x-robots-tag')||'')&&!/<meta[^>]+name=["'](?:robots|bingbot|googlebot)["'][^>]+(?:noindex|\bnone\b)/i.test(html),url+' disallows indexing');
    ready.add(url);
  }catch(e){failed.push(String(e.message))}
}
const bing=[...ready].filter(u=>!receipts[u]?.bing);
const google=[...ready].filter(u=>!receipts[u]?.websub);
if(bing.length)try{
  assert.equal((await (await get(site+'/'+keyFile)).text()).trim(),key,'IndexNow ownership file mismatch');
  const status=await notify('https://www.bing.com/indexnow',{
    headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host:'rudranaada.com',key,keyLocation:site+'/'+keyFile,urlList:bing})
  });
  assert.ok([200,202].includes(status),'Unexpected IndexNow response '+status);
  record('bing',bing,status);
}catch(e){failed.push('Bing: '+e.message)}
if(google.length)try{
  assert.ok(rss.includes('rel="hub" href="'+hub+'"')&&rss.includes('href="'+feedURL+'"'),'Missing RSS hub or self link');
  const status=await notify(hub,{body:new URLSearchParams({'hub.mode':'publish','hub.url':feedURL})});
  record('websub',google,status);
}catch(e){failed.push('Google WebSub: '+e.message)}
if(changed){
  fs.mkdirSync('.search-receipts',{recursive:true});
  fs.writeFileSync(file,JSON.stringify(receipts,null,2));
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'changed=true\n');
}
if(failed.length)throw Error(failed.join('\n'));
if(!changed)console.log('No new notifications due.');
