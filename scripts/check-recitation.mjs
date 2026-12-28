// Run against a local or preview build with Node 24.
import assert from 'node:assert/strict';
const base=new URL(process.argv[2] || 'http://localhost:3000');
const hymns={'gajendra-stuti':28,'lingashtakam':9,'kalabhairava-ashtakam':9,
  'shiva-panchakshara-stotram':6,'mahalakshmi-ashtakam':11,'achyutashtakam':9,
  'lalita-sahasranama':183,'shiva-sahasranama':182,'hanuman-chalisa':40,
  'aditya-hrudayam':31,'soundarya-lahari':100,'shiva-tandava-stotram':17,'kanakadhara-stotram':21};
async function get(path) {
  const response=await fetch(new URL(path,base));
  assert.equal(response.status,200,path);
  return response;
}
const sitemap=await (await get('/sitemap.xml')).text();
for (const [script,lang] of Object.entries({english:'sa-Latn',telugu:'sa-Telu',kannada:'sa-Knda',hindi:'sa-Deva'})){
  const suffix=script==='english'?'':'/'+script;
  const pdf='/downloads/vishnu-sahasranama-'+script+'.pdf';
  const reader=await (await get('/stotrams/vishnu-sahasranama'+suffix)).text();
  assert.ok(reader.includes(pdf),pdf);
  assert.equal(Buffer.from(await (await get(pdf)).arrayBuffer()).subarray(0,5).toString(),'%PDF-');
  for (const [slug,count] of Object.entries(hymns)) {
    const path='/stotrams/'+slug+suffix;
    assert.ok(sitemap.includes(path+'</loc>'),path);
    const html=await (await get(path)).text();
    assert.ok(html.includes('lang="'+(slug==='hanuman-chalisa'?lang.replace('sa-','awa-'):lang)+'"'),path);
    if (['lalita-sahasranama','shiva-sahasranama','hanuman-chalisa','aditya-hrudayam','soundarya-lahari','shiva-tandava-stotram','kanakadhara-stotram'].includes(slug)) assert.ok(html.includes('id="meaning"'),path);
    assert.equal((html.match(/id="verse-\d+"/g)||[]).length,count,path);
    assert.ok(html.includes('rel="canonical" href="https://rudranaada.com'+path+'"'),path);
  }
}
console.log('52 hymn editions, four Vishnu readers/downloads, and sitemap entries checked.');
