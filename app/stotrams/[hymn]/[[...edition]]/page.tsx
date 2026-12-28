import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {SizeControls} from '@/components/Explore';
import {hymns,hymnUrl} from '@/lib/hymns';
import {isIndicScript} from '@/lib/indic-script';
import {languages,readerMeta,localNumber,renderHymnText,hymnHtmlLang,type ReaderScript} from '@/lib/recitation';
import styles from './reader.module.css';

type Params={hymn:string;edition?:string[]};
type Props={params:Promise<Params>};

export function generateStaticParams(){
  return hymns.flatMap(h=>languages.map(script=>({
    hymn:h.slug,edition:script==='english'?[]:[script]
  })));
}
function read({hymn,edition=[]}:Params){
  const h=hymns.find(item=>item.slug===hymn);
  const part=edition.length ? edition[0] : undefined;
  if(!h||edition.length>1||(part!==undefined&&!isIndicScript(part)))notFound();
  const script:ReaderScript=part??'english';
  return {h,script,meta:readerMeta[script]};
}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {h,script,meta}=read(await params);
  return {title:h.title+' in '+meta.label+(h.guide?' | Full Text & Meaning':' | Sanskrit text'),
    description:'Read '+h.title+' in '+meta.label+' script. '+h.introduction,
    alternates:{canonical:hymnUrl(h.slug,script),...(script==='english'?{types:{'text/markdown':'/markdown/stotrams/'+h.slug}}:{}),languages:Object.fromEntries(languages.map(s=>[hymnHtmlLang(s,h.language),hymnUrl(h.slug,s)]))}};
}

export default async function Page({params}:Props){
  const {h,script,meta}=read(await params);
  const verses=h.text.split('\n\n');
  const language=h.language??'Sanskrit';
  const lang=hymnHtmlLang(script,language);
  const render=(line:string)=>renderHymnText(line,script,language);
  const closingTitle=h.closingLabel??'Phalaśruti';
  const interval=verses.length>100?20:verses.length>40?10:5;
  const extraBlock=(block:{title:string;text:string},i:number,prefix:string)=><section className="stotraSection" id={prefix+'-'+i} key={prefix+'-'+i}>
    <h2 lang="en">{block.title}</h2>
    <div className="stotraBlocks">{block.text.split('\n\n').map((verse,j)=><div className="stotraVerse" key={j}><div aria-hidden="true"/><div>{verse.split('\n').map((line,k)=><span key={k} className="stotraLine">{render(line)}</span>)}</div></div>)}</div>
  </section>;
  return <div className={'stotraReaderPage stotraScript-'+script}>
    <header className="pageHero stotraHero"><div className="shell">
      <Breadcrumbs items={[{label:'Stotrams',href:'/stotrams'},{label:h.title,href:hymnUrl(h.slug)},...(script==='english'?[]:[{label:meta.label,href:hymnUrl(h.slug,script)}])]}/>
      <h1 className="stotraMainTitle" lang={lang}>{script==='english'?h.title:render(h.sanskrit)}</h1>
      {script!=='english'&&<p>{h.title} · {language} in {meta.label} script</p>}
      <p className="stotraHeroDek">{h.introduction}</p>
      <div className="stotraHeroActions"><a className="button buttonSmall" href="#recite">Start recitation ↓</a>
        {h.guide&&<a className="ink" href="#meaning">Meaning and context ↓</a>}
        <Link className="ink" href={h.related}>{h.link} →</Link></div>
    </div></header>
    <nav className="stotraLanguageBar" aria-label="Choose script"><div className="shell">
      <span className="stotraLanguageBarLabel">Read in</span>
      {languages.map(s=><Link key={s} href={hymnUrl(h.slug,s)} className={s===script?'active':''}
        aria-current={s===script?'page':undefined}>{readerMeta[s].nativeLabel}</Link>)}
    </div></nav>
    <div className="stotraUtility shell"><SizeControls/>
      <nav className="stotraJumpNav" aria-label="Jump to verse">
        {h.opening?.map((b,i)=><a key={i} href={'#opening-'+i}>{b.title}</a>)}
        {h.sections?.map(b=><a key={b.verse} href={'#verse-'+b.verse}>{b.title}</a>)}
        {verses.map((_,i)=>i%interval===0&&<a key={i} href={'#verse-'+(h.first+i)}>Verse {h.first+i}</a>)}
        {h.core<verses.length&&<a href="#closing">{closingTitle}</a>}
        {h.closing?.map((b,i)=><a key={i} href={'#end-'+i}>{b.title}</a>)}
      </nav>
    </div>
    <article id="recite" className={'stotraText shell '+styles.reader} lang={lang}>
      {h.opening?.map((block,i)=>extraBlock(block,i,'opening'))}
      <section className="stotraSection"><div className="stotraBlocks">
        {verses.map((verse,i)=>{
          const n=h.first+i;
          const section=h.sections?.find(s=>s.verse===n);
          return <div key={n}>
            {section&&<h2 lang="en">{section.title}</h2>}
            {i===h.core&&<h2 id="closing" lang="en">{closingTitle}</h2>}
            <div className="stotraVerse" id={'verse-'+n}>
              <a className="stotraVerseNumber" href={'#verse-'+n} aria-label={'Verse '+n}>{localNumber(n,script)}</a>
              <div>{verse.split('\n').map((line,j)=><span className="stotraLine" key={j}>{render(line)} </span>)}</div>
            </div>
          </div>;
        })}
      </div></section>
      {h.closing?.map((block,i)=>extraBlock(block,i,'end'))}
    </article>
    <section className="section shell">
      {h.guide&&<div className="stotraReadingGuide" lang="en" id="meaning">
        <h2>Meaning and context</h2>
        {h.guide.map(g=><section key={g.heading}><h3>{g.heading}</h3><p>{g.text}</p></section>)}
        <p><Link className="ink" href={h.related}>{h.link} →</Link></p>
        {h.links?.length&&<><h3>Related reading and recitations</h3><ul>{h.links.map(l=><li key={l.href}><Link className="ink" href={l.href}>{l.label}</Link></li>)}</ul></>}
      </div>}
      {!h.guide&&<Link className="ink" href={h.related}>{h.link} →</Link>}
      <details className="editionNotes"><summary>Edition notes and sources</summary>
        <div className="editionNotesBody"><p>{h.note}</p><p><a className="ink" href={h.url}>{h.source} ↗</a></p>
        {h.extraSources?.map(s=><p key={s.href}><a className="ink" href={s.href}>{s.label} ↗</a></p>)}
        <p>The four editions change script, not the meaning of the original text.</p></div>
      </details>
    </section>
  </div>;
}
