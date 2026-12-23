'use client';
import Link from 'next/link';
import {useState} from 'react';
import {festivalsByMonth2027,isProvisional} from '@/lib/festival-calendar-2027';
import {calendarSources} from '@/lib/calendar-sources';
const sourceNumbers=new Map(Object.keys(calendarSources).map((key,i)=>[key,i+1]));
const regions=[...new Set(festivalsByMonth2027.flatMap(m=>m.festivals.flatMap(f=>f.region.split(' · '))))].sort();
export function Calendar(){
  const [region,setRegion]=useState('');
  const [q,setQ]=useState('');
  const months=festivalsByMonth2027.map(m=>({...m,festivals:m.festivals.filter(f=>(!region||f.region.split(' · ').includes(region))&&[f.name,f.tradition,f.region,m.name].join(' ').toLowerCase().includes(q.trim().toLowerCase()))}));
  const count=months.reduce((n,m)=>n+m.festivals.length,0);
  return <><section className="shell"><div className="find">
    <label>Festival or month<input type="search" placeholder="Pongal, January…" value={q} onChange={e=>setQ(e.target.value)}/></label>
    <label>Region listed<select value={region} onChange={e=>setRegion(e.target.value)}><option value="">All regions</option>{regions.map(r=><option key={r}>{r}</option>)}</select></label>
    <button onClick={()=>{setRegion('');setQ('')}}>Reset</button>
  </div><p role="status">{count} entries{region&&' · Only dates tagged with this region are shown.'}</p>
      <nav className="monthJump" aria-label="Jump to month">
        {months.filter(m=>m.festivals.length).map(m=><a href={'#'+m.name.toLowerCase()} key={m.name}>{m.name}</a>)}
      </nav>
    </section>

    <section className="section"><div className="shell festivalCalendar">
      {months.filter(month=>month.festivals.length).map(month=><section className="festivalMonth" id={month.name.toLowerCase()} key={month.name}>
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
                <a href={'#source-'+sourceNumbers.get(item.source)} aria-label={'Source for '+item.name}>Source {sourceNumbers.get(item.source)} ↓</a>
              </div>
              {item.note&&<div className="festivalNote">{item.note}</div>}
            </div>
            <div className="festivalRowAction">{item.href?<Link href={item.href}>Read more →</Link>:<span>Calendar entry</span>}</div>
          </article>)}
        </div>
      </section>)}
    </div></section>

  </>
}
