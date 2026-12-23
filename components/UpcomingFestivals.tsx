import Link from 'next/link';
import {festivalCalendar2027,isProvisional} from '@/lib/festival-calendar-2027';

const fmt=(date:string)=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short'}).format(new Date(date+'T12:00:00'));

export function UpcomingFestivals(){
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
  const upcoming=festivalCalendar2027.filter(item=>item.date>=today).slice(0,5);

  if(!upcoming.length){
    return <div className="calendarEmpty">The 2027 curated calendar is complete. The next yearly calendar will appear here.</div>;
  }

  return <div className="upcomingFestivalGrid">
    {upcoming.map(item=><article className="upcomingFestivalCard" key={item.date+item.name}>
      <div className="calendarDate">{fmt(item.date)}{isProvisional(item)&&" · Provisional"}</div>
      <div>
        <h3>{item.name}</h3>
        <p>{item.meaning}</p>
        {item.href&&<Link href={item.href}>Explore →</Link>}
      </div>
    </article>)}
  </div>;
}
