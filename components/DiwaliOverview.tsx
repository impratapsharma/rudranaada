import Link from 'next/link';

const days=[
  {date:'27 Oct',name:'Dhanteras',href:'/festivals/dhanteras',note:'Health, prosperity and preparation'},
  {date:'28 Oct',name:'Choti Diwali / Naraka Chaturdashi',href:'/festivals/naraka-chaturdashi',note:'Krishna, Narakasura and regional cleansing traditions'},
  {date:'29 Oct',name:'Diwali / Lakshmi Puja',href:'/festivals/lakshmi-puja',note:'Main Amavasya night of lamps'},
  {date:'30 Oct',name:'Govardhan Puja / Annakut',href:'/festivals/govardhan-puja',note:'Krishna, Govardhan and gratitude'},
  {date:'31 Oct',name:'Bhai Dooj',href:'/festivals/bhai-dooj',note:'Brothers, sisters and family bonds'}
];

const stories=[
  ['Rama','Return to Ayodhya'],
  ['Lakshmi','Prosperity and auspiciousness'],
  ['Krishna','Narakasura and Govardhan'],
  ['Kali','Amavasya, protection and transformation'],
  ['Jain tradition','Mahavira’s nirvana'],
  ['Sikh tradition','Bandi Chhor Divas']
];

export function DiwaliOverview(){
  return <section className="diwaliOverview" aria-label="Diwali 2027 at a glance">
    <div className="diwaliOverviewHead">
      <div><div className="eyebrow">Diwali 2027 at a glance</div><h2>One festival season. Many stories.</h2></div>
      <div className="diwaliMainDate"><span>Lakshmi Puja · New Delhi</span><strong>29 October 2027</strong><small>Friday · Kartika Amavasya</small></div>
    </div>
    <div className="diwaliTimeline">
      {days.map(day=><Link href={day.href} className="diwaliTimelineItem" key={day.name}>
        <span>{day.date}</span><strong>{day.name}</strong><small>{day.note}</small>
      </Link>)}
    </div>
    <div className="diwaliStoryMap">
      <div className="diwaliStoryIntro"><strong>Why is Diwali celebrated?</strong><p>There is no single answer followed everywhere in India.</p></div>
      {stories.map(([name,note])=><div className="diwaliStoryItem" key={name}><strong>{name}</strong><span>{note}</span></div>)}
    </div>
    <p className="diwaliOverviewNote">Dates around the main night can vary by location because Hindu festivals follow lunar tithis and local ritual windows. Use a city-specific panchang for exact puja timings.</p>
  </section>;
}
