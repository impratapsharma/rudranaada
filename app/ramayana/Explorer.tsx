'use client'
import {useState,useEffect} from 'react'
import {people,kin,roles,personId} from '@/lib/ramayana-people'
import Link from 'next/link'
import {FamilyOverview} from './FamilyOverview'
import lives from '@/data/ramayana/lives.json'
import episodes from '@/data/ramayana/episodes.json'
const stories:Record<string,{path:string[];bio:string[]}>=lives
const chapters:Record<string,string[]>=episodes
function Journey({name}:{name:string}){
 const story=stories[name]
 if(!story)return null
 return <>{story.bio.map(t=><p key={t}>{t}</p>)}<div className="rpCues"><details><summary>Follow {name} through the epic · {story.path.length} episodes</summary>
 {story.path.map(id=>{const [title,range,book]=chapters[id];return <Link key={id} href={'/ramayana/'+id.replace('-','-kanda#')}><small>{book} · {range}</small>{title}</Link>})}
 </details></div></>
}
const normal=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export function Print(){return <button className="rpControl" onClick={()=>window.print()}>Print lesson or save PDF</button>}
export default function Explorer({tree=false}:{tree?:boolean}){
 const [query,setQuery]=useState(''),[branch,setBranch]=useState(''),[name,setName]=useState('Rama')
 const list=people.filter(p=>!tree||kin[p.name])
 useEffect(()=>{
  function sync(){
   const key=location.hash.slice(1)
   const person=people.find(p=>personId(p.name)===key)
   if(tree)setName(person&&kin[person.name]?person.name:'Rama')
   if(!tree&&person){setBranch('');setQuery('')}
  }
  sync();window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[tree])
 const shown=list.filter(p=>(!branch||p.group===branch)&&normal(p.name+' '+p.aliases+' '+(roles[p.name]||'')+(tree?'':' '+p.bio+' '+(stories[p.name]?.bio.join(' ')||''))).includes(normal(query.trim())))
 const current=people.find(p=>p.name===name)!
 const choose=(n:string)=><button type="button" className="rpControl" key={n} aria-pressed={name===n} onClick={()=>{
  setName(n);setQuery('');setBranch('');location.hash=personId(n)
  document.getElementById('focus-person')?.focus()
 }}>{n}</button>
 const scene=(p:typeof current)=><Link className="ink" href={p.href}>Read the scene in {p.book[0].toUpperCase()+p.book.slice(1)} Kanda →</Link>
 return <>
 {!tree&&<nav className="epicNames" aria-label="Character biographies">{Object.keys(stories).map(n=><a key={n} href={'#'+personId(n)} onClick={()=>{setQuery('');setBranch('');requestAnimationFrame(()=>document.getElementById(personId(n))?.scrollIntoView())}}>{n}</a>)}</nav>}
 <div className="rpRow"><input type="search" aria-label="Search characters" placeholder={tree?'Find a relative…':'Search a name or story…'} value={query} onChange={e=>setQuery(e.target.value)}/>
 <select aria-label="Filter by group" value={branch} onChange={e=>setBranch(e.target.value)}><option value="">All groups</option>{Array.from(new Set(list.map(p=>p.group))).map(g=><option key={g}>{g}</option>)}</select></div>
 <p role="status">{shown.length?shown.length+(shown.length===1?' person':' people'):'No matches. Try another spelling or group.'}</p>
 {tree?<><div className="rpRow">{(query||branch?shown.map(p=>p.name):['Rama','Sita','Angada','Hanuman','Ravana','Jatayu']).map(choose)}</div>
 <section className="rpFocus"><small>{current.group}</small><h2 tabIndex={-1} id="focus-person">{name}</h2>
 <div className="rpRow">{kin[name].map(([label,n])=><div key={n}><small>{label}</small>{choose(n)}</div>)}</div>
 <p className="rpIdentity">{roles[name]}</p><p>{current.bio}</p><div className="rpRow">{scene(current)}<Link className="ink" href={'/ramayana/characters#'+personId(name)}>Read {name}’s profile →</Link></div></section>
 <FamilyOverview choose={choose}/><details><summary>Browse every family</summary><div className="rpRow">{list.map(p=>choose(p.name))}</div></details></>:
 shown.map(p=><section id={personId(p.name)} key={p.name}><small>{p.group}</small><h2>{p.name}</h2><p className="rpIdentity">{roles[p.name]}</p>{stories[p.name]?<Journey name={p.name}/>:<p>{p.bio}</p>}<div className="rpRow">{scene(p)}{kin[p.name]&&<Link className="ink" href={'/ramayana/family-tree#'+personId(p.name)}>Explore relatives →</Link>}</div></section>)}
 </>
}
