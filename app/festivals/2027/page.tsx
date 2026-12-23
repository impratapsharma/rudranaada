import {Calendar} from '@/components/Calendar';
import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {festivalCalendar2027,festivalsByMonth2027,isProvisional} from '@/lib/festival-calendar-2027';
import {calendarSources} from '@/lib/calendar-sources';
import {JsonLd} from '@/components/JsonLd';
import {site} from '@/lib/site';

export const metadata:Metadata={
  title:'2027 Hindu Festival Calendar: Dates, Tithis & Meaning',
  description:'A curated 2027 Hindu festival calendar with major dates, tithis, regional notes and short explanations for Navratri, Diwali, Janmashtami, Shivaratri, Rama Navami and more.',
  alternates:{canonical:'/festivals/2027'}
};

const references=Object.entries(calendarSources);
const sourceNumbers=new Map(references.map(([key],index)=>[key,index+1]));

export default function Page(){
  return <>
    <JsonLd data={{
      '@context':'https://schema.org',
      '@type':'CollectionPage',
      name:'2027 Hindu Festival Calendar',
      url:site.url+'/festivals/2027',
      description:'A curated RudraNāda calendar of major Hindu festivals in 2027.',
      citation:Object.values(calendarSources).map(source=>source.href),
      hasPart:festivalCalendar2027.map(item=>({'@type':'Thing',name:item.name,description:item.date+' · '+item.meaning}))
    }}/>

    <section className="pageHero festivalCalendarHero"><div className="shell">
      <Breadcrumbs items={[{label:'Festivals',href:'/festivals'},{label:'2027 Calendar',href:'/festivals/2027'}]}/>
      <div className="eyebrow">RudraNāda · Festivals</div>
      <h1>2027 Hindu Festival Calendar</h1>
      <p>Find festival dates by month, compare regional observances and read the stories behind each day.</p>
    </div></section>

    <section className="section compactSection"><div className="shell">
      <div className="calendarNotice">
        <p>For exact puja and parana times, check your local temple or city panchanga. <a href="#sources">Calendar sources ↓</a></p>
      </div>
    </div></section>
    <Calendar/>
    <section className="section"><div className="shell copyColumns">
      <div><div className="eyebrow">How to read the calendar</div><h2>Why can two festivals share a tithi but fall on different days?</h2></div>
      <div className="sectionCopy">
        <p>A tithi is a lunar day. It can begin during one civil day and end during the next. The time of worship matters when deciding which date to observe.</p>
        <p>In 2027, Kolkata observes Kali Puja on 28 October and New Delhi observes Diwali Lakshmi Puja on 29 October. Both follow Amavasya.</p>
      </div>
    </div></section>

    <section className="section"><div className="shell">
      <div className="calendarSources" id="sources">
        <div className="eyebrow">Calendar sources</div>
        <h2>How we checked the dates</h2>
        <ol>
          {references.map(([key,source],index)=><li key={key} id={'source-'+(index+1)} style={{scrollMarginTop:'6rem'}}>
            <div className="sourceReference">
              <strong><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></strong>
              <span>{source.note}{key==='sringeri'&&<> <a href="https://www.sringeri.net/gallery/downloadables/panchangam">Browse Panchanga editions ↗</a></>}</span>
            </div>
          </li>)}
        </ol>
        <p><Link href="/festivals">All festival guides →</Link> · <Link href="/festivals/2026">2026 calendar archive</Link></p>
      </div>
    </div></section>
  </>;
}
