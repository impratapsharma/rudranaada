import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {FaqSection} from '@/components/FaqSection';
import {GuideContents} from '@/components/RamayanaGuide';
import {ParvaPagination} from '@/components/MahabharataParvas';
import {characterBySlug,characterPath} from '@/lib/mahabharata-characters';
import {getParva,parvaGuides,parvaBooks,parvaDirectoryPath,parvasUpdatedAt,readingTime,parvaSources} from '@/lib/mahabharata-parvas';
import {site} from '@/lib/site';

export const dynamicParams=false;
export function generateStaticParams(){return parvaGuides.map(g=>({parva:g.slug}));}
export async function generateMetadata({params}:{params:Promise<{parva:string}>}):Promise<Metadata>{
 const guide=getParva((await params).parva);if(!guide)notFound();
 const path=parvaDirectoryPath+'/'+guide.slug;
 return {title:guide.title,description:guide.description,alternates:{canonical:path,types:{'text/markdown':'/markdown'+path}},robots:{index:true,follow:true},openGraph:{title:guide.title,description:guide.description,type:'article',url:site.url+path,publishedTime:parvasUpdatedAt,modifiedTime:parvasUpdatedAt,...(guide.image?{images:[{url:guide.image.src,alt:guide.image.alt}]}:{})},twitter:{card:'summary_large_image',title:guide.title,description:guide.description,...(guide.image?{images:[guide.image.src]}:{})}};
}
export default async function Page({params}:{params:Promise<{parva:string}>}){
 const guide=getParva((await params).parva);if(!guide)notFound();
 const book=parvaBooks[guide.book-1],path=parvaDirectoryPath+'/'+guide.slug,sources=parvaSources(guide);
 const contents=[...guide.sections.map(s=>({id:s.id,heading:s.heading})),{id:'places',heading:'Places and kingdoms'},{id:'questions',heading:'Questions readers ask'},{id:'sources',heading:'Edition and sources'}];
 return <article className="ramayanaGuide parvaGuide">
 <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.description,mainEntityOfPage:site.url+path,datePublished:parvasUpdatedAt,dateModified:parvasUpdatedAt,inLanguage:'en-IN',author:{'@type':'Organization',name:site.name,url:site.url},publisher:{'@id':site.url+'/#organization'},isPartOf:{'@type':'CollectionPage',name:'Mahabharata: the 18 Parvas',url:site.url+parvaDirectoryPath},citation:sources.map(s=>s.href),...(guide.image?{image:site.url+guide.image.src}:{})}}/>
 <header className="guideHero shell"><Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'18 Parvas',href:parvaDirectoryPath},{label:book.name,href:path}]}/><div className="eyebrow">Book {book.book} of 18 · <span lang="sa">{book.sanskrit}</span></div><h1>{guide.title}</h1><p className="guideDek">{guide.dek}</p><div className="guideMeta"><span>By RudraNāda</span><time dateTime={parvasUpdatedAt}>27 December 2026</time><span>{readingTime(guide)} min read</span></div>
 {guide.image&&<figure className="parvaHeroArt"><img src={guide.image.src} alt={guide.image.alt} width="1200" height="675" fetchPriority="high"/><figcaption>{guide.image.caption}</figcaption></figure>}
 <div className="guideQuickAnswer"><strong>{book.name} in brief</strong><p>{guide.summary}</p></div></header>
 <div className="shell guideLayout"><aside className="guideSidebar"><GuideContents items={contents}/></aside><div className="guideBody">
 <p className="guideEdition"><strong>How to read this guide.</strong> Follow each traditional division in order. Section numbers identify the episode in Ganguli’s translation; where editions differ, the distinction is noted. This is an original reading guide rather than the complete Sanskrit text.</p>
 {guide.verse&&<figure className="parvaVerse"><blockquote lang="sa">{guide.verse.text}</blockquote><figcaption>{guide.verse.meaning}<small>{guide.verse.ref}</small></figcaption></figure>}
 <div className="guideProse">{guide.sections.map(s=><section key={s.id} id={s.id} className="parvaSection"><div className="parvaDivision">{s.division}</div><h2>{s.heading}</h2>{s.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<p className="guideReference">{s.reference}</p>
 {!!s.characters?.length&&<nav className="parvaPeople" aria-label={'Characters in '+s.heading}><strong>Characters in this episode</strong><div>{s.characters.map(slug=><Link key={slug} href={characterPath+'#'+slug}>{characterBySlug[slug]?.name}</Link>)}</div></nav>}
 {s.id==='maya'&&<Link className="ink" href={parvaDirectoryPath+'/sabha-parva#maya-sabha'}>Continue to the construction of Maya Sabha →</Link>}
 {s.id==='maya-sabha'&&<Link className="ink" href={parvaDirectoryPath+'/adi-parva#maya'}>Read how Arjuna rescued Maya →</Link>}
 {s.id==='education'&&<Link className="ink" href="/articles/karna-mahabharata-story-text-popular-retellings">Read Karna’s story and the textual tradition →</Link>}
 {s.id==='births'&&<Link className="ink" href={characterPath+'#group-roster'}>Explore the Sanskrit Kaurava name catalogue →</Link>}
 </section>)}</div>
 <section className="guideReadingMap" id="places"><h2>Places and kingdoms in {book.name}</h2><dl className="parvaPlaces">{guide.places.map(p=><div key={p.name}><dt>{p.name}</dt><dd>{p.description}</dd></div>)}</dl></section>
 <div id="questions"><FaqSection items={guide.questions}/></div>
 <section className="guideSources" id="sources"><h2>Edition notes and sources</h2><ul className="parvaNotes">{guide.notes.map(note=><li key={note}>{note}</li>)}</ul><ul>{sources.map(s=><li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a><p>{s.note}</p></li>)}</ul></section>
 <ParvaPagination book={book.book}/><p><Link className="ink" href={parvaDirectoryPath}>Browse all 18 Parvas →</Link> · <Link className="ink" href={characterPath}>Character encyclopedia →</Link></p>
 </div></div>
 </article>
}
