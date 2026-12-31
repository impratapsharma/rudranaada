import {EditionNotes} from '@/components/EditionNotes';
import Link from 'next/link';
import {pictures,verseByScene} from '@/lib/ramayana-passages';
import {GuideText} from '@/components/GuideText';
import {kandaGuides,ramayanaSources,type GuideSection,type GuideLink,type KandaGuide} from '@/lib/ramayana';

export function GuideContents({items}:{items:{id:string;heading:string}[]}){
  return <nav className="guideContents" aria-label="On this page">
    <details open><summary>On this page</summary><ol>{items.map(item=><li key={item.id}><a href={'#'+item.id}>{item.heading}</a></li>)}</ol></details>
  </nav>;
}

export function GuideSections({sections}:{sections:GuideSection[]}){
  return <div className="guideProse">{sections.map(section=><section id={section.id} key={section.id}>
    <h2>{section.heading}</h2>
    {section.people&&pictures[section.id]&&<figure className="epicPlate"><img src={'/images/edition/'+pictures[section.id][0]+'.webp'} alt={pictures[section.id][1]} loading="lazy" width="1536" height="1024"/><figcaption>{pictures[section.id][1]}</figcaption></figure>}
    {section.paragraphs.map((paragraph,index)=><p key={index}><GuideText text={paragraph}/></p>)}
    {section.people&&verseByScene[section.id]&&<blockquote className="epicVerse"><p lang="sa">{verseByScene[section.id][0]}</p><p>{verseByScene[section.id][1]}</p><cite>{verseByScene[section.id][2]}</cite><p>{verseByScene[section.id][3]}</p></blockquote>}
    {section.people&&section.people.length>0&&<div className="epicNames"><span>Characters</span>{section.people.map(name=><Link key={name} href={'/ramayana/characters#'+name.toLowerCase()}>{name}</Link>)}</div>}
  </section>)}</div>;
}

export function KandaDirectory({current}:{current?:string}){
  return <ol className="kandaDirectory">{kandaGuides.map(guide=><li key={guide.slug}>
    <Link href={'/ramayana/'+guide.slug} aria-current={current===guide.slug?'page':undefined}>
      <span className="kandaNumber">{String(guide.number).padStart(2,'0')}</span>
      <div><span className="kandaName">{guide.name}</span><span className="kandaDescription">{guide.title.split(': ')[1]}</span></div>
      <span aria-hidden="true">→</span>
    </Link>
  </li>)}</ol>;
}

export function GuideSources({sourceKeys,guide}:{sourceKeys:string[];guide?:KandaGuide}){
  return <EditionNotes sources={sourceKeys.map(key=>ramayanaSources[key])} notes={guide?[guide.editionNote]:['The first six Kandas follow the sarga numbering of the translations by Desiraju Hanumanta Rao and K. M. K. Murthy. For Uttara Kanda we follow Hari Prasad Shastri’s numbering.']}>
    {guide&&<><h3>Passage references</h3><ul className="editionPassages">
      {guide.sections.filter(s=>s.reference).map(s=><li key={s.id}><a href={'#'+s.id}>{s.heading}</a><span>{s.reference?.includes('–')?'Sargas':'Sarga'} {s.reference}</span></li>)}
    </ul></>}
  </EditionNotes>;
}

export function GuideRelated({links}:{links:GuideLink[]}){
  return <nav className="guideRelated" aria-label="Related reading"><h2>Continue reading and listening</h2><ul>{links.map(link=><li key={link.href}><Link href={link.href}>{link.label} <span aria-hidden="true">→</span></Link></li>)}</ul></nav>;
}

export function KandaReadingMap({guide}:{guide:KandaGuide}){
  return <section id="chapter-guide" className="guideReadingMap">
    <h2>Sargas of {guide.name}</h2>
    <div className="guideTableScroll" role="region" aria-label={guide.name+' chapter ranges'} tabIndex={0}>
      <table><caption>{guide.chapterCount} main numbered sargas{guide.number===7?' and supplementary chapters':''}</caption><thead><tr><th scope="col">Sargas</th><th scope="col">What happens</th></tr></thead>
      <tbody>{guide.readingMap.map(row=><tr key={row.from}><th scope="row">{row.from===row.to?row.from:`${row.from}–${row.to}`}</th><td><strong><a href={'#'+guide.sections.find(s=>{const range=s.reference?.split('–').map(Number);return range&&range[0]<=row.from&&row.from<=(range[1]??range[0])})?.id}>{row.title}</a></strong><p>{row.summary}</p></td></tr>)}</tbody></table>
    </div>
  </section>;
}

export function KandaPagination({guide}:{guide:KandaGuide}){
  const previous=kandaGuides[guide.number-2];
  const next=kandaGuides[guide.number];
  return <nav className="kandaPagination" aria-label="Continue through the Ramayana">
    <Link href={previous?'/ramayana/'+previous.slug:'/ramayana'}><span>← {previous?'Previous book':'Main guide'}</span><strong>{previous?.name??'The Valmiki Ramayana'}</strong></Link>
    <Link href={next?'/ramayana/'+next.slug:'/ramayana'}><span>{next?'Next book':'Return to the guide'} →</span><strong>{next?.name??'Explore the whole epic'}</strong></Link>
  </nav>;
}
