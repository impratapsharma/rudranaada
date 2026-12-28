'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {characters,characterGroups,characterBySlug,parvaName,type Character,type Group} from '@/lib/mahabharata-characters';

const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();
const groups=Object.entries(characterGroups) as [Group,string][];
const matches=(c:Character,q:string)=>normalize([c.name,c.sanskrit,c.aliases,c.role,c.family,characterGroups[c.group]].join(' ')).includes(q);

export function MahabharataCharacterDirectory({referenceLinks}:{referenceLinks:Record<string,string[]>}){
  const [query,setQuery]=useState('');
  const [group,setGroup]=useState<Group|'all'>('all');
  const [sort,setSort]=useState<'group'|'az'>('group');
  const [target,setTarget]=useState('');
  const filtered=useMemo(()=>characters.filter(c=>(group==='all'||c.group===group)&&matches(c,normalize(query))),[query,group]);
  const sections=!filtered.length?[]:sort==='az'?[{key:'alphabetical',label:'A–Z',items:[...filtered].sort((a,b)=>a.name.localeCompare(b.name,'en'))}]:groups.map(([key,label])=>({key,label,items:filtered.filter(c=>c.group===key)})).filter(s=>s.items.length);
  function reset(){setQuery('');setGroup('all');}
  function jump(slug:string){reset();setTarget(slug);}
  useEffect(()=>{if(target){const node=document.getElementById(target);if(node){node.scrollIntoView({block:'start'});node.focus({preventScroll:true});}setTarget('');}},[target,filtered]);
  useEffect(()=>{const hash=window.location.hash.slice(1);if(characterBySlug[hash])setTarget(hash);},[]);
  return <div className="characterDirectory" id="character-directory">
    <div className="characterControls">
      <div className="characterSearchRow">
        <label className="characterSearch"><span>Search characters</span><input value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder="Name, alias, family or role"/></label>
        <label><span>Family or affiliation</span><select value={group} onChange={e=>setGroup(e.target.value as Group|'all')}><option value="all">All groups</option>{groups.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        <label><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value as 'group'|'az')}><option value="group">Group</option><option value="az">Name (A–Z)</option></select></label>
      </div>
      <div className="characterCount"><p aria-live="polite">{filtered.length} of {characters.length} entries</p>{(query||group!=='all')&&<button type="button" onClick={reset}>Clear filters</button>}</div>
      {!query&&group==='all'&&sort==='group'&&<nav className="characterJump" aria-label="Jump to character groups">{groups.map(([key,label])=><a key={key} href={'#group-'+key}>{label}</a>)}</nav>}
    </div>
    {filtered.length===0&&<div className="characterEmpty"><h2>No characters found</h2><p>Try another name or alternate spelling, or clear the filters.</p><button onClick={reset}>Show all characters</button></div>}
    {sections.map(section=><section className="characterSection" id={'group-'+section.key} key={section.key} aria-labelledby={'heading-'+section.key}>
      <div className="characterSectionHead"><h2 id={'heading-'+section.key}>{section.label}</h2><span>{section.items.length} {section.items.length===1?'entry':'entries'}</span></div>
      {section.key==='roster'&&<p className="characterRosterNote">The Sanskrit family lists include variant spellings and repeated names; not every entry denotes a separate son of Dhritarashtra.</p>}
      <div className={'characterGrid'+(section.key==='roster'?' characterRosterGrid':'')}>{section.items.map(character=><article id={character.slug} tabIndex={-1} className={'characterEntry'+(character.kind==='catalogue'?' characterCatalogue':'')} key={character.slug}>
        <header className="characterEntryHead"><h3>{character.name} <span lang="sa">{character.sanskrit}</span></h3><a className="characterPermalink" href={'#'+character.slug} aria-label={'Link to '+character.name}>#</a></header>
        <p className="characterRole">{character.role}</p>
        {character.aliases!==character.name&&<p className="characterAliases">Also known as: {character.aliases}</p>}
        {character.family&&<p className="characterFamily"><strong>Family:</strong> {character.family}</p>}
        <p>{character.story}</p>{character.legacy&&<p>{character.legacy}</p>}
        <div className="characterRefs"><strong>Read in the Mahabharata</strong><ul>{character.refs.map(([book,episode],i)=><li key={book+'-'+episode}><Link href={referenceLinks[character.slug][i]}>{parvaName(book)}</Link> · {episode}</li>)}</ul></div>
        <div className="characterRelated"><strong>Related:</strong> {character.related.map(slug=><a key={slug} href={'#'+slug} onClick={()=>jump(slug)}>{characterBySlug[slug]?.name}</a>)}</div>
        {['arjuna','draupadi','ulupi','chitrangada-manipura','subhadra','iravan','babruvahana','abhimanyu'].includes(character.slug)&&<Link className="ink characterFurther" href="/mahabharata/arjuna-wives-and-children">Arjuna’s wives and children →</Link>}
        {['abhimanyu','bhishma','drona','karna','shalya','jayadratha','ghatotkacha','duryodhana'].includes(character.slug)&&<Link className="ink characterFurther" href="/mahabharata/kurukshetra-war">The eighteen days at Kurukshetra →</Link>}
        {character.reading&&<Link className="ink characterFurther" href={character.reading.href}>{character.reading.label} →</Link>}
      </article>)}</div>
    </section>)}
  </div>;
}
