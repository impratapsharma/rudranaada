import {Explore} from '../Reading'
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {GuideContents,GuideSections,GuideSources,GuideRelated,KandaReadingMap,KandaPagination,KandaDirectory} from '@/components/RamayanaGuide';
import {getKanda,kandaGuides,ramayanaSources,ramayanaUpdatedAt,readingMinutes} from '@/lib/ramayana';
import {site} from '@/lib/site';

export const dynamicParams=false;
export function generateStaticParams(){return kandaGuides.map(guide=>({kanda:guide.slug}));}
export async function generateMetadata({params}:{params:Promise<{kanda:string}>}):Promise<Metadata>{
  const guide=getKanda((await params).kanda);
  if(!guide)notFound();
  const url=site.url+'/ramayana/'+guide.slug;
  return {title:guide.title,description:guide.description,alternates:{canonical:url,types:{'text/markdown':'/markdown/ramayana/'+guide.slug}},robots:{index:true,follow:true},
    openGraph:{title:guide.title,description:guide.description,type:'article',url,publishedTime:ramayanaUpdatedAt,modifiedTime:'2026-12-31'},
    twitter:{card:'summary_large_image',title:guide.title,description:guide.description}};
}

export default async function Page({params}:{params:Promise<{kanda:string}>}){
  const guide=getKanda((await params).kanda);
  if(!guide)notFound();
  const sourceKeys=guide.number===7?[guide.sourceKey,'scholarship','uttaraVerse']:guide.number===1?[guide.sourceKey,'gitaPress']:[guide.sourceKey];
  const contents=[...guide.sections.map(({id,heading})=>({id,heading})),{id:'chapter-guide',heading:'Sargas'},{id:'all-kandas',heading:'All seven Kandas'}];
  return <article className="ramayanaGuide">
    <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.description,
      mainEntityOfPage:site.url+'/ramayana/'+guide.slug,datePublished:ramayanaUpdatedAt,dateModified:'2026-12-31',inLanguage:'en-IN',
      author:{'@type':'Organization',name:site.name,url:site.url},publisher:{'@id':site.url+'/#organization'},
      isPartOf:{'@type':'CollectionPage',name:'Valmiki Ramayana reading guide',url:site.url+'/ramayana'},
      citation:sourceKeys.map(key=>ramayanaSources[key].href)}}/>
    <header className="guideHero shell">
      <Breadcrumbs items={[{label:'Ramayana',href:'/ramayana'},{label:guide.name,href:'/ramayana/'+guide.slug}]}/>
      <div className="eyebrow">Book {guide.number} of 7 <span aria-hidden="true">·</span> <span lang="sa">{guide.sanskrit}</span></div>
      <h1>{guide.title}</h1><p className="guideDek">{guide.dek}</p>
      <div className="guideMeta"><span>By RudraNāda</span><time dateTime="2026-12-31">31 December 2026</time><span>{readingMinutes(guide)} min read</span></div>
    </header>
    <div className="shell guideLayout">
      <aside className="guideSidebar"><GuideContents items={contents}/></aside>
      <div className="guideBody">
        <GuideSections sections={guide.sections}/>
        <KandaReadingMap guide={guide}/>
        {guide.slug==='yuddha-kanda'&&<section><h2>Agastya’s prayer to the Sun</h2><p>Read the 31 verses of <Link className="ink" href="/stotrams/aditya-hrudayam">Aditya Hrudayam</Link> in English, Hindi, Telugu or Kannada script.</p></section>}
        {guide.slug==='sundara-kanda'&&<section><h2>Hanuman in devotional poetry</h2><p>Read <Link className="ink" href="/stotrams/hanuman-chalisa">Hanuman Chalisa</Link>, Tulsidas’s forty chaupais recalling Hanuman’s service to Rama.</p></section>}
        <Explore/>
        <GuideRelated links={guide.related}/>
        <KandaPagination guide={guide}/>
        <section id="all-kandas"><h2>Explore all seven Kandas</h2><KandaDirectory current={guide.slug}/></section>
        <GuideSources sourceKeys={sourceKeys} guide={guide}/>
      </div>
    </div>
  </article>;
}
