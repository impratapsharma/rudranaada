'use client';
import {useState} from 'react';
import Link from 'next/link';
import {MusicCard} from './MusicCard';
import type {MusicEntry} from '@/lib/music';
type Story={slug:string;title:string;category:string;minutes:number;image?:string;tags:string[]};
const normalise=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function Archive({items}:{items:Story[]}){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('');
  const matches=items.filter(a=>(!category||category===a.category)&&normalise([a.title,a.category,...a.tags].join(' ')).includes(normalise(query)));
  return <>
    <div className="find"><label>Search stories<input type="search" placeholder="Try Karna or Krishna" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <label>Topic<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All topics</option>{[...new Set(items.map(a=>a.category))].sort().map(c=><option key={c}>{c}</option>)}</select></label></div>
    <p role="status">{matches.length} {matches.length===1?'story':'stories'}</p>
    <div className="storyList">{matches.map(a=><Link key={a.slug} href={'/articles/'+a.slug}>{a.image&&<img src={a.image} alt="" loading="lazy" width="160" height="90"/>}<div><small>{a.category} · {a.minutes} min</small><h3>{a.title}</h3></div></Link>)}</div>
    {!matches.length&&<button onClick={()=>{setCategory('');setQuery('')}}>Show all stories</button>}
  </>
}
const chants:Record<string,string[]>={
 'om-namah-shivaya-meditation':['Mantra','ॐ नमः शिवाय','Oṃ namaḥ śivāya','Salutations to Shiva.','/articles/om-namah-shivaya-meaning-origin-panchakshara','Sri Rudram and the five syllables'],
 'om-namo-narayanaya':['Mantra','ॐ नमो नारायणाय','Oṃ namo nārāyaṇāya','Salutations to Narayana.','/music/om-namo-narayanaya','Om Namo Narayanaya'],
 'om-namo-narayanaya-meditation':['Mantra','ॐ नमो नारायणाय','Oṃ namo nārāyaṇāya','A longer setting of the eight-syllable salutation to Narayana.','/music/om-namo-narayanaya-meditation','Meditation recording'],
 'ram-naam':['Nāma-japa','राम','Rāma','Repeating the name of Sri Rama.','/deities/hanuman','Hanuman and Rama'],
 'aham-brahmasmi':['Mahāvākya','अहं ब्रह्मास्मि','Ahaṃ brahmāsmi','“I am Brahman.” This saying comes from the Brihadaranyaka Upanishad (1.4.10).','/music/aham-brahmasmi','About this recording'],
 'kalabhairava-ashtakam':['Stotra','कालभैरवाष्टकम्','Kālabhairavāṣṭakam','Eight verses in praise of Kalabhairava, guardian of Kashi.','/music/kalabhairava-ashtakam','About the hymn']
};
export function ChantLibrary({songs}:{songs:MusicEntry[]}){
  const [q,setQ]=useState('');
  const [kind,setKind]=useState('');
  const results=songs.filter(s=>{const info=chants[s.slug];return info&&(!kind||kind===info[0])&&normalise([s.title,...s.themes,...info].join(' ')).includes(normalise(q))});
  return <>
    <div className="find"><label>Search by name or phrase<input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Shiva, Rama, नारायणाय"/></label>
    <label>Type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">All recordings</option>{[...new Set(Object.values(chants).map(a=>a[0]))].map(k=><option key={k}>{k}</option>)}</select></label></div>
    <p>Listen to the musical settings below. In the Roman spelling, ā and ī mark long vowels. Ś sounds like the “sh” in Shiva.</p>
    {!results.length&&<p role="status">No recording matches. <button onClick={()=>{setQ('');setKind('')}}>Clear filters</button></p>}
    <div className="grid3">{results.map(s=>{const [type,sa,roman,meaning,url,label]=chants[s.slug];return <article className="chant" key={s.slug}><small>{type}</small><h2 lang="sa">{sa}</h2><em>{roman}</em><p>{meaning}</p><Link className="ink" href={url}>{label} →</Link><MusicCard entry={s}/></article>})}</div>
  </>
}
export function SizeControls(){
  const [size,setSize]=useState(1);
  return <div className="sizeControl">Text size {['A−','A','A+'].map((label,i)=><button key={label} aria-label={['Smaller','Standard','Larger'][i]+' text'} aria-pressed={size===i} onClick={e=>{setSize(i);e.currentTarget.closest('.stotraReaderPage')?.setAttribute('data-size',String(i))}}>{label}</button>)}</div>
}
