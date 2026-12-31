import {Explore} from './Reading'
import {forest} from '@/components/Edition';
import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {MusicCard} from '@/components/MusicCard';
import {GuideContents,GuideSections,GuideSources,KandaDirectory} from '@/components/RamayanaGuide';
import {ramayanaOverview as guide,ramayanaSources,readingMinutes} from '@/lib/ramayana';
import {fullSongs} from '@/lib/music';
import {site} from '@/lib/site';

export const metadata:Metadata={
  title:'Valmiki Ramayana: Story, Seven Kandas & Characters',description:guide.description,
  alternates:{canonical:'/ramayana',types:{'text/markdown':'/markdown/ramayana'}},robots:{index:true,follow:true},
  openGraph:{title:guide.title,description:guide.description,type:'article',url:site.url+'/ramayana',modifiedTime:'2026-12-31'},
  twitter:{card:'summary_large_image',title:guide.title,description:guide.description}
};

const contents=[
  {id:'voices',heading:'Sita tells Anasuya about her wedding'},
  {id:'seven-kandas',heading:'The seven Kandas'},
  ...guide.sections.slice(0,2).map(({id,heading})=>({id,heading})),
  {id:'story-beginnings',heading:'The story in sequence'},
  {id:'characters',heading:'Characters and relationships'},
  {id:'places',heading:'Places in the Ramayana'},
  ...guide.sections.slice(9).map(({id,heading})=>({id,heading})),
  {id:'listen',heading:'Listen to RudraNāda'},
];

export default function Page(){
  const releases=fullSongs.filter(song=>['ramayana-orchestral','ram-naam'].includes(song.slug));
  return <article className="ramayanaGuide">
    <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.description,
      mainEntityOfPage:site.url+'/ramayana',dateModified:'2026-12-31',inLanguage:'en-IN',
      author:{'@type':'Organization',name:site.name,url:site.url},publisher:{'@id':site.url+'/#organization'},
      citation:Object.values(ramayanaSources).map(source=>source.href)}}/>
    <header className="guideHero shell">
      <Breadcrumbs items={[{label:'Ramayana',href:'/ramayana'}]}/>
      <div className="illustrated"><img src={forest} alt="Rama and Lakshmana meet Hanuman in Kishkindha"/>
        <div><h1>Valmiki Ramayana</h1><p className="guideDek">Valmiki asks Narada if he knows a man who keeps his word, remembers a kindness and can master his anger. Narada names Rama, the eldest son of Dasharatha, king of Ayodhya.</p>
        <Link className="ink" href="/ramayana/kishkindha-kanda">Read about their meeting in Kishkindha Kanda →</Link></div>
      </div>
      <Explore/>
      <nav className="journey" aria-label="Places in story order">{[['Ayodhya','ayodhya'],['Chitrakuta','ayodhya'],['Panchavati','aranya'],['Kishkindha','kishkindha'],['Lanka','sundara'],['Return to Ayodhya','yuddha']].map(([name,path])=><Link href={'/ramayana/'+path+'-kanda'} key={name}>{name}</Link>)}</nav>
      <div className="guideMeta"><span>By RudraNāda</span><span>Updated <time dateTime="2026-12-31">31 December 2026</time></span><span>{readingMinutes(guide)} min read</span></div>

    </header>
    <div className="shell guideLayout">
      <aside className="guideSidebar"><GuideContents items={contents}/></aside>
      <div className="guideBody">
        <section id="voices"><h2>Sita tells Anasuya about her wedding</h2>
          <p>When Rama and Lakshmana visit Mithila, Janaka tells them how he found Sita while ploughing a field for a sacrifice. Years later, Anasuya asks Sita how she came to marry Rama. Sita remembers her father’s anxiety as she grew older. She also remembers that even after Rama broke the bow he waited for his father’s consent.</p>
          <p><Link href="/ramayana/bala-kanda#marriage">Janaka at Mithila</Link> · <Link href="/ramayana/ayodhya-kanda#anasuya">Sita with Anasuya</Link></p>
        </section>
        <section id="seven-kandas"><h2>The seven Kandas of the Ramayana</h2><KandaDirectory/></section>
        <GuideSections sections={guide.sections.slice(0,9)}/>
        <section id="characters"><h2>The main characters and their relationships</h2>
          <div className="guideTableScroll" role="region" aria-label="Ramayana characters" tabIndex={0}><table><caption>People whose choices shape the epic</caption><thead><tr><th scope="col">Character</th><th scope="col">Relationship and role</th></tr></thead><tbody>{guide.characters.map(([name,relationship,role])=><tr key={name}><th scope="row">{name}</th><td><strong>{relationship}</strong><p>{role}</p></td></tr>)}</tbody></table></div>
          <p>Read more about <Link href="/deities/hanuman">Hanuman</Link> and <Link href="/deities/parashurama">Parashurama</Link>.</p>
        </section>
        <section id="places"><h2>Places in the Ramayana</h2><dl className="guidePlaces">{guide.places.map(([name,role])=><div key={name}><dt>{name}</dt><dd>{role}</dd></div>)}</dl></section>
        <GuideSections sections={guide.sections.slice(9)}/>
        <section id="listen"><h2>Listen to RudraNāda</h2><div className="guideMusic">{releases.map(song=><MusicCard key={song.videoId} entry={song}/>)}</div></section>
        <GuideSources sourceKeys={Object.keys(ramayanaSources)}/>
      </div>
    </div>
  </article>;
}
