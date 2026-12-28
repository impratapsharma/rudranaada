import {SizeControls} from "./Explore";
import Link from 'next/link';
import {languages,readerMeta,localNumber,renderText,type ReaderScript} from '@/lib/recitation';
export type {ReaderScript} from '@/lib/recitation';
import {vishnuSahasranamaSections,vishnuSahasranamaCounts,vishnuRecitationSource} from '@/lib/vishnu-sahasranama';
import {Breadcrumbs} from '@/components/Breadcrumbs';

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

      <h1 className="stotraMainTitle" lang={meta.htmlLang}>{title}</h1>
      <p className="stotraHeroDek">{script==='english'
        ? 'Read the Sanskrit text in Roman letters. The marks ē and ō indicate long vowels.'
        : <>Sanskrit in {meta.label} script.</>
      }</p>
      <div className="stotraHeroActions">
        <a className="button buttonSmall" href="#purva-pithika">Start recitation ↓</a>
        <a className="ink" download href={'/downloads/vishnu-sahasranama-'+script+'.pdf'}>Download PDF · {meta.nativeLabel} ↓</a>
        <span className="stotraCount">{vishnuSahasranamaCounts.sahasranamaVerses} core verses</span>
      </div>
    </div></section>

    <nav className="stotraLanguageBar" aria-label="Choose script"><div className="shell">
      <span className="stotraLanguageBarLabel">Read in</span>
      {languages.map(item=><Link
        className={item===script?'active':''}
        href={scriptHref(item)}
        key={item}
        aria-current={item===script?'page':undefined}
      >{readerMeta[item].nativeLabel}</Link>)}
    </div></nav>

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
            return <div className="stotraVerse" key={index} id={block.number?section.id+'-'+block.number:undefined}>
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
      <details className="editionNotes" id="sources">
        <summary>Edition notes and sources</summary><div className="editionNotesBody">
        <p>The wording and order of prayers follow <a className="ink" href={vishnuRecitationSource}>Stotra Nidhi’s Sri Vishnu Sahasranama Stotram</a>. All four scripts share the same Sanskrit text.</p>
        <p>Verse 51 uses <span lang={meta.htmlLang}>{renderText('सदसत्क्षरमक्षरम्',script)}</span>. Stotra Nidhi also records the reading <span lang={meta.htmlLang}>{renderText('सदक्षरमसत्क्षरम्',script)}</span>.</p>
      </div></details>
    </div></section>
  </div>;
}
