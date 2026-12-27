import {SizeControls} from "./Explore";
import Link from 'next/link';
import {scriptMeta,toIndicScript,type IndicScript} from '@/lib/indic-script';
import {toIast} from '@/lib/sanskrit-iast';
import {vishnuSahasranamaSections,vishnuSahasranamaCounts,vishnuRecitationSource} from '@/lib/vishnu-sahasranama';
import {Breadcrumbs} from '@/components/Breadcrumbs';

export type ReaderScript='english'|IndicScript;

const languages:ReaderScript[]=['english','telugu','hindi','kannada'];

const readerMeta:Record<ReaderScript,{label:string;nativeLabel:string;htmlLang:string}>={
  english:{label:'English (Roman)',nativeLabel:'English',htmlLang:'sa-Latn'},
  hindi:{label:scriptMeta.hindi.label,nativeLabel:scriptMeta.hindi.nativeLabel,htmlLang:scriptMeta.hindi.htmlLang},
  telugu:{label:scriptMeta.telugu.label,nativeLabel:scriptMeta.telugu.nativeLabel,htmlLang:scriptMeta.telugu.htmlLang},
  kannada:{label:scriptMeta.kannada.label,nativeLabel:scriptMeta.kannada.nativeLabel,htmlLang:scriptMeta.kannada.htmlLang}
};

const digitSets:Record<ReaderScript,string>={
  english:'0123456789',
  hindi:'०१२३४५६७८९',
  telugu:'౦౧౨౩౪౫౬౭౮౯',
  kannada:'೦೧೨೩೪೫೬೭೮೯'
};

function localNumber(number:number,script:ReaderScript){
  return String(number).replace(/\d/g,d=>digitSets[script][Number(d)]!);
}

function renderText(text:string,script:ReaderScript){
  if(script==='english'){
    // Retain the long vowel marks used in the recitation edition.
    return toIast(text).replace(/e/g,'ē').replace(/o/g,'ō').replace(/ṃ/g,'ṁ').replace(/ṛ/g,'r̥');
  }
  if(script==='hindi')return text;
  // Use the regional anusvara spellings only in this reader. Keep clusters
  // like the one in Śārṅga intact, where a virama already precedes ṅ.
  const localText=text.replace(/मङ्गल/g,'मङ्गळ').replace(/नलिन/g,'नळिन')
    .replace(/ङ्(?=[क-घ])|ञ्(?=[च-झ])|ण्(?=[ट-ढ])|न्(?=[त-ध])|म्(?=[प-भष])/g,
      (match,offset:number)=>text[offset-1]==='्'?match:'ं')
    .replace(/स्तोत्रम् (?=स्तुति|नाम)/g,'स्तोत्रं ');
  return toIndicScript(localText,script);
}

function scriptHref(script:ReaderScript){
  return script==='english'
    ? '/stotrams/vishnu-sahasranama'
    : '/stotrams/vishnu-sahasranama/'+script;
}

export function VishnuSahasranamaReader({script}:{script:ReaderScript}){
  const meta=readerMeta[script];
  const title=script==='english'?'Śrī Viṣṇu Sahasranāma Stotram':renderText('श्री विष्णु सहस्रनाम स्तोत्रम्',script);
  const punctuation=(last:boolean)=>script==='english'?(last?' ||':' |'):(last?' ॥':' ।');

  return <div className={'stotraReaderPage stotraScript-'+script}>
    <section className="pageHero stotraHero"><div className="shell">
      <Breadcrumbs items={[
        {label:'Stotrams',href:'/stotrams'},
        {label:'Vishnu Sahasranāma',href:'/stotrams/vishnu-sahasranama'},
        ...(script==='english'?[]:[{label:meta.label,href:scriptHref(script)}])
      ]}/>
      <div className="eyebrow">Vishnu Sahasranāma · {meta.nativeLabel}</div>
      <h1 className="stotraMainTitle" lang={meta.htmlLang}>{title}</h1>
      <p className="stotraHeroDek">{script==='english'
        ? 'Read the Sanskrit text in Roman letters. The marks ē and ō indicate long vowels.'
        : <>The complete Sanskrit Vishnu Sahasranāma in {meta.label} script.</>
      }</p>
      <div className="stotraHeroActions">
        <a className="button buttonSmall" href="#purva-pithika">Start recitation ↓</a>
        <span className="stotraCount">{vishnuSahasranamaCounts.sahasranamaVerses} core verses</span>
      </div>
    </div></section>

    <div className="stotraLanguageBar" aria-label="Choose script"><div className="shell">
      <span className="stotraLanguageBarLabel">Read in</span>
      {languages.map(item=><Link
        className={item===script?'active':''}
        href={scriptHref(item)}
        key={item}
        aria-current={item===script?'page':undefined}
      >{readerMeta[item].nativeLabel}</Link>)}
    </div></div>

    <div className="stotraUtility shell">
      <SizeControls/>
      <nav className="stotraJumpNav" aria-label="Jump to section">
        <a href="#purva-pithika">Opening</a>
        <a href="#purva-nyasa">Viniyoga</a>
        <a href="#dhyana">Dhyānam</a>
        <a href="#sahasranama">1000 Names</a>
        <a href="#phala-shruti">Phalaśruti</a>
      </nav>

    </div>

    <article className="stotraText shell" lang={meta.htmlLang}>
      {vishnuSahasranamaSections.map(section=><section className="stotraSection" id={section.id} key={section.id}>
        <div className="stotraSectionHead">
          <div className="eyebrow">{section.englishTitle}</div>
          <h2>{renderText(section.title,script)}</h2>
        </div>
        <div className="stotraBlocks">
          {section.blocks.map((block,index)=>{
            if(block.type==='speaker')return <h3 className="stotraSpeaker" key={index}>{renderText(block.text,script)}</h3>;
            const extra=block.additional?<small lang="en" style={{display:'block',color:'var(--muted)',fontSize:'0.82rem'}}>Additional prayer</small>:null;
            if(block.type==='line')return <p className="stotraStandalone" key={index}>{extra}{renderText(block.text,script)}</p>;
            return <div className="stotraVerse" key={index}>
              {block.number&&<span className="stotraVerseNumber" aria-label={'Verse '+block.number}>{localNumber(block.number,script)}</span>}
              <div>{extra}{block.lines.map((line,lineIndex)=>{
                const last=lineIndex===block.lines.length-1;
                const mark=last||lineIndex%2===1?punctuation(last):'';
                return <span className="stotraLine" key={lineIndex}>{renderText(line,script)}{mark}{!last&&' '}</span>;
              })}</div>
            </div>;
          })}
        </div>
      </section>)}
    </article>

    <section className="section stotraSourceSection"><div className="shell">
      <details className="stotraSourcePanel">
        <summary>Edition notes and sources</summary>
        <p>The wording and order of prayers follow <a className="ink" href={vishnuRecitationSource}>Stotra Nidhi’s Sri Vishnu Sahasranama Stotram</a>. All four scripts share the same Sanskrit text.</p>
        <p>Verse 51 uses <span lang={meta.htmlLang}>{renderText('सदसत्क्षरमक्षरम्',script)}</span>. Stotra Nidhi also records the reading <span lang={meta.htmlLang}>{renderText('सदक्षरमसत्क्षरम्',script)}</span>.</p>
      </details>
    </div></section>
  </div>;
}
