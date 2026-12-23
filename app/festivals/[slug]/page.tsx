import type {Metadata} from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {festivalGuides,getFestivalGuide,getRelatedFestivalGuides} from '@/lib/festival-guides';
import {festivalCalendar2027,isProvisional} from '@/lib/festival-calendar-2027';
import {site} from '@/lib/site';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {getArticleEnhancement} from '@/lib/article-enhancements';
import {QuickAnswer} from '@/components/QuickAnswer';
import {FaqSection} from '@/components/FaqSection';
import {DiwaliOverview} from '@/components/DiwaliOverview';
import {citationUrls,resolveSourceHref} from '@/lib/source-links';

const markdownSlugs=new Set(['navratri','diwali']);

export function generateStaticParams(){return festivalGuides.map(guide=>({slug:guide.slug}))}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const guide=getFestivalGuide(slug);
  if(!guide)return{};
  return {
    title:guide.seoTitle??guide.title,
    description:guide.description,
    alternates:{canonical:'/festivals/'+guide.slug,types:markdownSlugs.has(guide.slug)?{'text/markdown':'/markdown/festivals/'+guide.slug}:undefined},
    authors:[{name:guide.author??'Pratap Sharma',url:'/authors/pratap'}],
    openGraph:{type:'article',title:guide.seoTitle??guide.title,description:guide.description,url:site.url+'/festivals/'+guide.slug,publishedTime:guide.publishedAt,modifiedTime:guide.updatedAt??guide.publishedAt,tags:guide.tags,authors:[guide.author??'Pratap Sharma'],images:guide.featuredImage?[{url:guide.featuredImage.src,alt:guide.featuredImage.alt}]:undefined},
    twitter:{card:'summary_large_image',title:guide.seoTitle??guide.title,description:guide.description,images:guide.featuredImage?[guide.featuredImage.src]:undefined}
  };
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const guide=getFestivalGuide(slug);
  if(!guide)notFound();
  const author=guide.author??'Pratap Sharma';
  const relatedGuides=getRelatedFestivalGuides(guide.slug);
  const enhancement=getArticleEnhancement(guide.slug)??(guide.quickAnswer&&guide.keyTakeaways&&guide.faq?{quickAnswer:guide.quickAnswer,keyTakeaways:guide.keyTakeaways,faq:guide.faq}:undefined);
  const citations=citationUrls(guide.sources);
  const provisional=festivalCalendar2027.some(item=>item.href==='/festivals/'+slug&&isProvisional(item));

  return <div className="articlePage festivalGuidePage"><article className="articleWrap researchArticle">
    <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.description,datePublished:guide.publishedAt,dateModified:guide.updatedAt??guide.publishedAt,mainEntityOfPage:site.url+'/festivals/'+guide.slug,author:{'@type':'Person','@id':site.url+'/authors/pratap#person',name:author,url:site.url+'/authors/pratap'},image:guide.featuredImage?.src,publisher:{'@id':site.url+'/#organization'},articleSection:'Festivals',about:guide.tags.map(name=>({'@type':'Thing',name})),inLanguage:'en-IN',keywords:guide.tags.join(', '),citation:citations.length?citations:undefined}}/>

    <Breadcrumbs items={[{label:'Festivals',href:'/festivals'},{label:guide.title,href:'/festivals/'+guide.slug}]}/>
    <div className="eyebrow">Festival guide</div>
    <h1>{guide.title}</h1>
    <p className="lede">{guide.dek}</p>
    <p className="festivalNote"><Link href="/festivals/2027">View the 2027 festival calendar →</Link></p>

    <div className="articleMeta">
      <span>{new Date(guide.publishedAt).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</span>
      {guide.updatedAt&&<><span>·</span><span>Updated {new Date(guide.updatedAt).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</span></>}
      <span>·</span><span>{guide.readingMinutes} min read</span><span>·</span><Link href="/authors/pratap" className="authorLink">{author}</Link>
    </div>

    {guide.featuredImage&&<figure className="articleFeaturedImage"><Image src={guide.featuredImage.src} alt={guide.featuredImage.alt} width={1280} height={720} sizes="(max-width: 920px) 100vw, 920px"/>{guide.featuredImage.caption&&<figcaption>{guide.featuredImage.caption}</figcaption>}</figure>}
    {enhancement&&<QuickAnswer answer={enhancement.quickAnswer} takeaways={enhancement.keyTakeaways}/>}
    {guide.slug==='diwali'&&<DiwaliOverview/>}

    <div className="articleBody">
      {guide.body.map((section,index)=><section key={index}>
        {section.heading&&<h2>{section.heading}</h2>}
        {section.paragraphs.map((paragraph,pIndex)=><p key={pIndex}>{paragraph}</p>)}
        {section.image&&<figure className="articleInlineImage"><Image src={section.image.src} alt={section.image.alt} width={1280} height={720} sizes="(max-width: 760px) 100vw, 760px"/>{section.image.caption&&<figcaption>{section.image.caption}</figcaption>}</figure>}
        {section.items&&<ul className="articleList">{section.items.map(item=><li key={item}>{item}</li>)}</ul>}
      </section>)}
    </div>

    {enhancement&&<FaqSection items={enhancement.faq}/>}
    {guide.relatedLinks&&guide.relatedLinks.length>0&&<section className="internalJourney"><div className="eyebrow">Continue inside RudraNāda</div><div className="internalJourneyLinks">{guide.relatedLinks.map(link=><Link href={link.href} key={link.href}>{link.label}<span>→</span></Link>)}</div></section>}

    {relatedGuides.length>0&&<section className="internalJourney">
      <div className="eyebrow">Related festival guides</div>
      <div className="internalJourneyLinks">
        {relatedGuides.map(item=><Link href={'/festivals/'+item.slug} key={item.slug}>{item.title.replace(/ 20\d{2}:.*/, '')}<span>→</span></Link>)}
      </div>
    </section>}

    {guide.sources&&guide.sources.length>0&&<section className="articleSources"><div className="eyebrow">Research references</div><h2>Texts and references consulted</h2>
      {provisional&&<p className="sourceIntro">South Indian dates after Ugadi are provisional until the next Sringeri Panchanga is available. <Link href="/festivals/2027#sources">See calendar sources →</Link></p>}
      {guide.sources.map(source=>{const href=resolveSourceHref(source);return <div className="sourceReference" key={source.label}>{href?<strong><a href={href} target="_blank" rel="noreferrer">{source.label} ↗</a></strong>:<strong>{source.label}</strong>}{source.note&&<span>{source.note}</span>}</div>})}</section>}
    <div className="tagRow">{guide.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div>
  </article></div>;
}
