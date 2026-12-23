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
        <strong>Which calendar should I follow?</strong>
        <p>Sringeri’s Kannada Panchanga covers the start of 2027 through Ugadi on 7 April. Later South Indian dates are provisional until the next edition is available. For North India we use Drik Panchang for New Delhi. Regional entries link to their own calendars.</p>
        <p>Use your temple or city panchanga for puja and parana times. <a href="#sources">See the sources</a></p>
      </div>
      <nav className="monthJump" aria-label="Jump to month">
        {festivalsByMonth2027.filter(m=>m.festivals.length).map(m=><a href={'#'+m.name.toLowerCase()} key={m.name}>{m.name}</a>)}
      </nav>
    </div></section>

    <section className="section"><div className="shell festivalCalendar">
      {festivalsByMonth2027.filter(month=>month.festivals.length).map(month=><section className="festivalMonth" id={month.name.toLowerCase()} key={month.name}>
        <div className="festivalMonthHead"><span>{String(month.month).padStart(2,'0')}</span><h2>{month.name}</h2></div>
        <div className="festivalRows">
          {month.festivals.map(item=><article className="festivalRow" key={item.date+item.name}>
            <time dateTime={item.date}>
              <strong>{new Date(item.date+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric'})}</strong>
              <span>{new Date(item.date+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'})}</span>
            </time>
            <div className="festivalRowMain">
              <div className="festivalNameLine"><h3>{item.name}</h3><span className="festivalTradition">{item.tradition}</span></div>
              {item.tithi&&<div className="festivalTithi">{item.tithi}</div>}
              <p>{item.meaning}</p>
              <div className="festivalRegion">{item.region}</div>
              <div className="festivalNote">
                {isProvisional(item)&&<strong>Provisional · </strong>}
                <a href={calendarSources[item.source].href}>{calendarSources[item.source].label} ↗</a>
              </div>
              {item.note&&<div className="festivalNote">{item.note}</div>}
            </div>
            <div className="festivalRowAction">{item.href?<Link href={item.href}>Read more →</Link>:<span>Calendar entry</span>}</div>
          </article>)}
        </div>
      </section>)}
    </div></section>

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
        <p><a href={calendarSources.sringeri.href}>Sri Sringeri Sharada Peetham, Kannada Panchanga (PDF)</a> · See pages 49–54 for January through Ugadi. <a href="https://www.sringeri.net/gallery/downloadables/panchangam">Panchanga editions</a></p>
        <p>Drik Panchang provides the <a href={calendarSources.north.href}>North Indian calendar</a>, <a href={calendarSources.kannada.href}>Kannada calendar</a> and <a href={calendarSources.tamil.href}>Tamil calendar</a>. Check the location shown when opening a link.</p>
        <p><Link href="/festivals">All festival guides →</Link> · <Link href="/festivals/2026">2026 calendar archive</Link></p>
      </div>
    </div></section>
  </>;
}
