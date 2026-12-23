import type {Metadata} from 'next';
import Link from 'next/link';
import {fullSongs} from '@/lib/content';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {MusicCard} from '@/components/MusicCard';
import {QuickAnswer} from '@/components/QuickAnswer';
import {FaqSection} from '@/components/FaqSection';
import {getHubEnhancement} from '@/lib/hub-enhancements';
import {UpcomingFestivals} from '@/components/UpcomingFestivals';
import {festivalGuides} from '@/lib/festival-guides';
import {JsonLd} from '@/components/JsonLd';
import {SourcePanel} from '@/components/SourcePanel';
import {hubSources,citationUrls} from '@/lib/source-links';
import {site} from '@/lib/site';

// Allow the next request to refresh the upcoming list after one hour.
export const revalidate=3600;

export const metadata:Metadata={title:'Hindu Festivals 2027 | Calendar, Stories & Traditions',description:'Explore the 2027 Hindu festival calendar, Ganesh Chaturthi, Navratri, Dussehra and other festivals through their stories, regional traditions and RudraNāda music.',alternates:{canonical:'/festivals'},robots:{index:true,follow:true}};

const festivalSlugs=['aaya-re-ganpati','nag-panchami','mahakali'];

export default function Page(){
  const enhancement=getHubEnhancement('festivals');
  const releases=fullSongs.filter(v=>festivalSlugs.includes(v.slug));
  const sources=hubSources.festivals??[];
  const citations=citationUrls(sources);
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Hindu Festivals 2027 | RudraNāda',description:'Festival dates, stories, regional traditions and source-aware guides from RudraNāda.',url:site.url+'/festivals',citation:citations,hasPart:festivalGuides.map(guide=>({'@type':'Article',name:guide.title,url:site.url+'/festivals/'+guide.slug}))}}/>
    <section className="pageHero"><div className="shell"><Breadcrumbs items={[{label:'Festivals',href:'/festivals'}]}/><div className="eyebrow">Festivals</div><h1>Hindu Festivals in 2027</h1><p>Explore the dates, stories and traditions behind each festival, from Pongal in Tamil Nadu to Chhath in Bihar.</p></div></section>

    <section className="section compactSection"><div className="shell"><div className="hubLongform"><QuickAnswer answer={enhancement.quickAnswer} takeaways={enhancement.keyTakeaways}/></div></div></section>

    <section className="section"><div className="shell">
      <div className="sectionHead">
        <div><div className="eyebrow">Coming up</div><h2>The next sacred days on the calendar.</h2></div>
        <Link href="/festivals/2027">View the full 2027 calendar →</Link>
      </div>
      <UpcomingFestivals/>
    </div></section>

    <section className="section"><div className="shell">
      <div className="festivalCalendarFeature">
        <div>
          <div className="eyebrow">2027 Hindu Festival Calendar</div>
          <h2>Find a festival by month.</h2>
          <p>Sringeri’s Kannada Panchanga covers dates through Ugadi on 7 April. Later South Indian dates are provisional. North Indian dates follow Drik Panchang for New Delhi.</p>
        </div>
        <Link className="button" href="/festivals/2027">Open 2027 calendar</Link>
      </div>
    </div></section>

    <section className="section"><div className="shell festivalFeatureGrid">
      <div className="featuredEssay">
        <div className="eyebrow">Read for Diwali</div>
        <h2>Diwali 2027 · 29 October</h2>
        <p>Tamil Deepavali and Kolkata’s Kali Puja fall on 28 October. New Delhi observes Lakshmi Puja on 29 October. Follow the five days from Dhanteras to Bhai Dooj.</p>
        <Link href="/festivals/diwali">Read the Diwali 2027 guide →</Link>
      </div>
      <div className="featuredEssay">
        <div className="eyebrow">Read before Navratri</div>
        <h2>Sharad Navratri 2027 · 30 September to 9 October</h2>
        <p>Our guide follows the nine forms of Durga, separates textual tradition from later custom, and explains why Vijayadashami also carries Sri Rama’s victory in many traditions.</p>
        <Link href="/festivals/navratri">Read the Navratri 2027 guide →</Link>
      </div>
    </div></section>

    <section className="section"><div className="shell copyColumns"><div><div className="eyebrow">Why traditions differ</div><h2>The same festival can carry a different memory in the next state, town or family.</h2></div><div className="sectionCopy"><p>Hindu festivals are not a single uniform calendar of identical practices. Regional history, temple traditions, local deities, family customs and different retellings can change what is emphasized and how it is celebrated.</p><p>Our festival guides keep that diversity visible. We distinguish a textual story from a regional custom instead of pretending one explanation covers everyone.</p></div></div></section>

    <section className="section"><div className="shell">
      <div className="sectionHead"><div><div className="eyebrow">Festival guides</div><h2>Go beyond the date.</h2></div><p>Each guide keeps the current year at the top while the permanent URL stays the same, so the story, meaning and traditions can grow over time.</p></div>
      <div className="grid3">{festivalGuides.map(guide=><Link className="card festivalGuideCard" href={'/festivals/'+guide.slug} key={guide.slug}><div className="eyebrow">{guide.title.includes('2027') ? '2027 guide' : 'Festival guide'}</div><h3>{guide.title.replace(/ 20\d{2}:.*/, '')}</h3><p>{guide.dek}</p><span>Read guide →</span></Link>)}</div>
    </div></section>

    <section className="section"><div className="shell"><div className="sectionHead"><div><div className="eyebrow">From the music</div><h2>Three festivals, three very different moods.</h2></div><p>Ganpati arrives with drums. Nag Panchami can become a quiet prayer for protection. Dussehra can be heard through the fierce presence of Mahakali.</p></div><div className="grid3">{releases.map(v=><MusicCard entry={v} key={v.videoId}/>)}</div></div></section>

    <section className="section"><div className="shell"><div className="hubLongform"><FaqSection items={enhancement.faq}/></div></div></section>
    <SourcePanel sources={sources} title="Calendar references"/>
  </>;
}
