import type {Metadata} from 'next';
import {Heading,chariot} from '@/components/Edition';
import {Player} from '@/components/Player';
import Link from 'next/link';
import {fullSongs} from '@/lib/content';
import {MusicCard} from '@/components/MusicCard';
import {JsonLd} from '@/components/JsonLd';
import {site} from '@/lib/site';
import {FaqSection} from '@/components/FaqSection';
import {getHubEnhancement} from '@/lib/hub-enhancements';
import {parvaDirectoryPath,parvaHref} from '@/lib/mahabharata-parvas';
import {SourcePanel} from '@/components/SourcePanel';
import {hubSources,citationUrls} from '@/lib/source-links';

export const metadata:Metadata={title:'Mahabharata: Stories, Characters & RudraNāda Music',description:'Explore the Mahabharata through Krishna, Arjuna, Karna, Abhimanyu, Draupadi, Bhishma, Kurukshetra, the Bhagavad Gita and RudraNāda music.',alternates:{canonical:'/mahabharata',types:{'text/markdown':'/markdown/mahabharata'}},robots:{index:true,follow:true}};

const parvas=[
  ['Adi','The Kuru family, the princes’ education and Draupadi’s swayamvara.'],
  ['Sabha','Yudhishthira holds the Rajasuya. A game of dice costs him his kingdom.'],
  ['Vana','The Pandavas spend twelve years in the forest. A Yaksha questions Yudhishthira.'],
  ['Virata','The brothers and Draupadi live in disguise in the court of Virata.'],
  ['Udyoga','Krishna travels to Hastinapura to seek peace. Both sides gather allies.'],
  ['Bhishma','The Bhagavad Gita and the first ten days of battle, ending with Bhishma’s fall.'],
  ['Drona','Drona takes command. Abhimanyu enters the Chakravyuha.'],
  ['Karna','Karna leads the Kaurava army and faces Arjuna.'],
  ['Shalya','Shalya takes command. Bhima and Duryodhana fight with gadās.'],
  ['Sauptika','Ashwatthama attacks the sleeping camp after the battle.'],
  ['Stri','Gandhari and the women of the two families mourn the dead.'],
  ['Shanti','Yudhishthira asks Bhishma how a king should govern.'],
  ['Anushasana','Bhishma answers questions on conduct and recites Vishnu Sahasranama.'],
  ['Ashvamedhika','Arjuna follows the horse of Yudhishthira’s Ashvamedha yajna.'],
  ['Ashramavasika','Dhritarashtra, Gandhari and Kunti retire to the forest.'],
  ['Mausala','The Yadavas fight among themselves at Prabhasa. Krishna leaves the world.'],
  ['Mahaprasthanika','The Pandavas and Draupadi set out on their final journey.'],
  ['Svargarohana','Yudhishthira searches for his brothers and Draupadi in the afterlife.']
];
const battles=[['1–10','Bhishma leads the Kauravas. On the tenth day Arjuna advances with Shikhandi.'],['11–15','Drona takes command. Abhimanyu dies on day 13 and Arjuna pursues Jayadratha the next day.'],['16–17','Karna leads the army until his duel with Arjuna.'],['18','Yudhishthira kills Shalya. Bhima faces Duryodhana by the lake.']];
export default function Page(){
  const enhancement=getHubEnhancement('mahabharata');
  const releases=fullSongs.filter(v=>v.themes.includes('Mahabharata'));
  const uthParth=releases.find(v=>v.slug==='uth-parth');
  const sources=[...(hubSources.mahabharata??[]),{label:'Mahabharata · K. M. Ganguli translation, Books 1–18',href:'https://sacred-texts.com/categories/mahabharata',note:'Books 6–9 cover the battle. The genealogy below follows the royal line of succession.'}];
  const citations=citationUrls(sources);
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Mahabharata | RudraNāda',description:'RudraNāda music and story pathways through the Mahabharata.',url:site.url+'/mahabharata',mainEntity:{'@type':'ItemList',itemListElement:releases.map((v,index)=>({'@type':'ListItem',position:index+1,name:v.title,url:site.url+'/music/'+v.slug}))},citation:citations}}/>

    <Heading name="Mahabharata" path="/mahabharata" title="Mahabharata"/>
    <div className="shell edition">
      <div className="illustrated">
        {uthParth&&<Player song={uthParth} art={chariot} alt="Krishna and Arjuna on the battlefield"/>}
        <div><h2>Before the first arrow</h2><p>Arjuna recognises his teacher Drona and his grandfather Bhishma in the army facing him. How can he fight the men who raised and trained him? His conversation with Krishna forms the Bhagavad Gita, part of the Bhishma Parva.</p>
        <Link className="ink" href="/bhagavad-gita">Read the 18 chapters of the Gita →</Link></div>
      </div>
      <nav className="scriptLinks" aria-label="Mahabharata guide"><Link href="/mahabharata/characters">Character encyclopedia</Link><a href="#family">Kuru family</a><Link href={parvaDirectoryPath}>Read all 18 Parvas</Link><a href="#war">War chronology</a><a href="#songs">Songs</a></nav>
      <section id="family"><h2>The Kuru family <Link href="/mahabharata/characters">Explore all character profiles →</Link></h2>
        <div className="lineage"><div>Shantanu and Ganga’s son <b>Bhishma</b> gives up his claim to the throne.</div>
        <div>Shantanu and Satyavati’s son <b>Vichitravirya</b> becomes king after his brother Chitrangada.</div></div>
        <p>Vichitravirya dies without children. At Satyavati’s request, her son Vyasa fathers the next generation through niyoga. Dhritarashtra, Pandu and Vidura grow up together.</p>
        <div className="kuruTree">
          <strong>Vyasa’s sons</strong>
          <div className="branches">
            <div><h3>Dhritarashtra</h3><p>Son of Ambika</p><strong>With Gandhari</strong><p>Duryodhana, Dushasana and their 98 brothers, and a daughter, Duhshala.</p></div>
            <div><h3>Pandu</h3><p>Son of Ambalika</p><strong>With Kunti</strong><p>Yudhishthira, Bhima and Arjuna.</p><strong>With Madri</strong><p>Nakula and Sahadeva.</p></div>
            <div><h3>Vidura</h3><p>Son of a palace attendant</p><strong>Uncle to both families</strong><p>Vidura advises Dhritarashtra and warns the Pandavas of the danger at the house of lac.</p></div>
          </div>
        </div>
        <p>The five Pandavas marry Draupadi. Arjuna also marries Subhadra, Krishna’s sister. Their son Abhimanyu marries Uttara. Abhimanyu and Uttara’s son Parikshit succeeds Yudhishthira.</p>
        <div className="illustrated kin"><img loading="lazy" src="/images/edition/kunti-karna.webp" alt="Kunti speaks to Karna on the riverbank"/><div><h3>Where does Karna fit in?</h3><p>Before she married Pandu, Kunti gave birth to Karna. On the eve of the war she asks him to join his younger brothers. He makes her a promise about four of them.</p><Link className="ink" href="/articles/karna-mahabharata-story-text-popular-retellings">Read Karna’s answer to Kunti →</Link></div></div>
      </section>
      <section id="parvas"><h2>The 18 Parvas</h2><p>Read the epic in order. The first detailed guides are now available, with the remaining books listed in the reading sequence.</p><div className="books">{parvas.map(([name,summary],i)=><details key={name}><summary><b>{String(i+1).padStart(2,'0')}</b> {name} Parva</summary><p>{summary}</p>{parvaHref(i+1)?<Link className="ink" href={parvaHref(i+1)!}>Read {name} Parva →</Link>:<Link className="ink" href={parvaDirectoryPath+'#'+name.toLowerCase()+'-parva'}>View in reading order →</Link>}{i===5&&<Link className="ink" href="/bhagavad-gita">Bhagavad Gita →</Link>}{i===12&&<Link className="ink" href="/stotrams/vishnu-sahasranama">Vishnu Sahasranama →</Link>}</details>)}</div><p><Link className="ink" href={parvaDirectoryPath}>Explore the Mahabharata library →</Link></p></section>
      <section id="war"><h2>The war at Kurukshetra</h2>{battles.map(([days,event])=><div className="timeline" key={days}><b>{days==='18'?'Day':'Days'} {days}</b><span>{event}</span></div>)}</section>
      <section id="songs"><h2>Characters in song <Link href="/music">All music →</Link></h2><div className="grid3">{releases.map(v=><MusicCard key={v.videoId} entry={v}/>)}</div></section>
    </div>
    <section className="section"><div className="shell"><div className="hubLongform"><FaqSection items={enhancement.faq}/></div></div></section>
    <SourcePanel sources={sources}/>
  </>
}
