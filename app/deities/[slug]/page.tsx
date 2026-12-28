import type {Metadata} from 'next';
import {Portrait} from '@/components/Edition';
import Link from 'next/link';
import {GuideRelated} from '@/components/RamayanaGuide';
import {ramayanaConnections} from '@/lib/ramayana';
import {notFound} from 'next/navigation';
import {deityHubs,fullSongs} from '@/lib/content';
import {deityProfiles,deityStories} from '@/lib/deity-content';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {MusicCard} from '@/components/MusicCard';
import {JsonLd} from '@/components/JsonLd';
import {SourcePanel} from '@/components/SourcePanel';
import {hubSources,citationUrls} from '@/lib/source-links';
import {site} from '@/lib/site';

const storyLabels:Record<string,string>={krishna:'Why Yashoda’s rope fell short',shiva:'How Shiva became Neelakantha',devi:'Durga and Mahishasura',hanuman:'Hanuman’s journey across the sea',narasimha:'Prahlada and the pillar',parashurama:'The two Ramas in Mithila'};
export function generateStaticParams(){return deityHubs.map(d=>({slug:d.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const d=deityHubs.find(x=>x.slug===slug);if(!d)return{};return{title:d.name,description:d.description,alternates:{canonical:'/deities/'+d.slug},robots:{index:true,follow:true}}}

export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const d=deityHubs.find(x=>x.slug===slug);const profile=deityProfiles[slug];if(!d||!profile)notFound();const related=fullSongs.filter(m=>m.themes.some(t=>t.toLowerCase()===d.name.toLowerCase()||t.toLowerCase()===d.slug));const sources=hubSources['deity-'+slug]??[];const citations=citationUrls(sources);return <>
  <JsonLd data={{'@context':'https://schema.org','@type':'WebPage',name:d.name,description:d.description,url:site.url+'/deities/'+d.slug,about:{'@type':'Thing',name:d.name},isPartOf:{'@id':site.url+'/#website'},citation:citations.length?citations:undefined}}/>
  <header className="shell editionHead"><Breadcrumbs items={[{label:'Deities',href:'/deities'},{label:d.name,href:'/deities/'+d.slug}]}/>
    <div className="profileIntro"><Portrait slug={slug}/><div><h1>{d.name}</h1><p>{profile.intro}</p><Link className="ink" href={slug==='parashurama'?'/ramayana/bala-kanda#parashurama':deityStories[slug]}>{storyLabels[slug]} →</Link></div></div></header>
  {profile.sections.map(section=><section className="section" key={section.heading}><div className="shell copyColumns"><div><h2>{section.heading}</h2></div><div className="sectionCopy">{section.paragraphs.map(p=><p key={p}>{p}</p>)}</div></div></section>)}
  {slug==='shiva'&&<section className="section"><div className="shell">
    <h2>Prayers to Shiva</h2>
    <nav aria-label="Shiva prayers and stories" className="scriptLinks">
      <Link href="/stotrams/shiva-sahasranama">Shiva Sahasranama</Link>
      <Link href="/stotrams/shiva-tandava-stotram">Shiva Tandava Stotram</Link>
      <Link href="/stotrams/shiva-panchakshara-stotram">Shiva Panchakshara Stotram</Link>
      <Link href="/stotrams/lingashtakam">Lingashtakam</Link>
      <Link href="/stotrams/kalabhairava-ashtakam">Kalabhairava Ashtakam</Link>
      <Link href="/articles/mahamrityunjaya-mantra-meaning-rigveda-tryambakam">Mahamrityunjaya Mantra</Link>
      <Link href="/articles/dakshinamurti-shiva-silent-guru-meaning">Why Dakshinamurti teaches in silence</Link>
    </nav>
  </div></section>}
  {slug==='krishna'&&<div className="shell scriptLinks"><Link href="/stotrams/achyutashtakam">Recite Achyutashtakam</Link></div>}
  {slug==='devi'&&<div className="shell scriptLinks"><Link href="/stotrams/lalita-sahasranama">Lalita Sahasranama</Link><Link href="/stotrams/soundarya-lahari">Soundarya Lahari</Link><Link href="/stotrams/kanakadhara-stotram">Kanakadhara Stotram</Link><Link href="/stotrams/mahalakshmi-ashtakam">Mahalakshmi Ashtakam</Link></div>}
  {slug==='hanuman'&&<div className="shell scriptLinks"><Link href="/stotrams/hanuman-chalisa">Read Hanuman Chalisa</Link></div>}
  {ramayanaConnections[slug]&&<section className="section"><div className="shell hubLongform"><GuideRelated links={ramayanaConnections[slug]}/></div></section>}
  {related.length>0&&<section className="section"><div className="shell"><div className="sectionHead"><div><h2>Songs about {d.name}</h2></div></div><div className="grid3">{related.map(m=><MusicCard entry={m} key={m.videoId}/>)}</div></div></section>}
  <SourcePanel sources={sources}/>
</>}
