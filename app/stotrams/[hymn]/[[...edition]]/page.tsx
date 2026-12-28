import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {SizeControls} from '@/components/Explore';
import {hymns,hymnUrl} from '@/lib/hymns';
import {isIndicScript} from '@/lib/indic-script';
import {languages,readerMeta,localNumber,renderText,type ReaderScript} from '@/lib/recitation';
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
  return {title:h.title+' in '+meta.label+' | Sanskrit text',
    description:'Read '+h.title+' in '+meta.label+' script. '+h.introduction,
    alternates:{canonical:hymnUrl(h.slug,script)}};
}

export default async function Page({params}:Props){
  const {h,script,meta}=read(await params);
  const verses=h.text.split('\n\n');
  return <div className={'stotraReaderPage stotraScript-'+script}>
    <header className="pageHero stotraHero"><div className="shell">
      <Breadcrumbs items={[{label:'Stotrams',href:'/stotrams'},{label:h.title,href:hymnUrl(h.slug)}]}/>
      <h1 className="stotraMainTitle" lang={meta.htmlLang}>{script==='english'?h.title:renderText(h.sanskrit,script)}</h1>
      {script!=='english'&&<p>{h.title} · Sanskrit in {meta.label} script</p>}
      <p className="stotraHeroDek">{h.introduction}</p>
      <div className="stotraHeroActions"><a className="button buttonSmall" href="#recite">Start recitation ↓</a>
        <Link className="ink" href={h.related}>{h.link} →</Link></div>
    </div></header>
    <nav className="stotraLanguageBar" aria-label="Choose script"><div className="shell">
      <span className="stotraLanguageBarLabel">Read in</span>
      {languages.map(s=><Link key={s} href={hymnUrl(h.slug,s)} className={s===script?'active':''}
        aria-current={s===script?'page':undefined}>{readerMeta[s].nativeLabel}</Link>)}
    </div></nav>
    <div className="stotraUtility shell"><SizeControls/>
      <nav className="stotraJumpNav" aria-label="Jump to verse">
        {verses.map((_,i)=>i%5===0&&<a key={i} href={'#verse-'+(h.first+i)}>Verse {h.first+i}</a>)}
        {h.core<verses.length&&<a href="#closing">Phalaśruti</a>}
      </nav>
    </div>
    <article id="recite" className={'stotraText shell '+styles.reader} lang={meta.htmlLang}>
      <section className="stotraSection"><div className="stotraBlocks">
        {verses.map((verse,i)=>{
          const n=h.first+i;
          return <div key={n}>
            {i===h.core&&<h2 id="closing" lang="en">Phalaśruti</h2>}
            <div className="stotraVerse" id={'verse-'+n}>
              <a className="stotraVerseNumber" href={'#verse-'+n} aria-label={'Verse '+n}>{localNumber(n,script)}</a>
              <div>{verse.split('\n').map((line,j)=><span className="stotraLine" key={j}>{renderText(line,script)} </span>)}</div>
            </div>
          </div>;
        })}
      </div></section>
    </article>
    <section className="section shell">
      <Link className="ink" href={h.related}>{h.link} →</Link>
      <details className="editionNotes"><summary>Edition notes and sources</summary>
        <div className="editionNotesBody"><p>{h.note}</p><p><a className="ink" href={h.url}>{h.source} · Sanskrit text ↗</a></p></div>
      </details>
    </section>
  </div>;
}
