'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {familyById,familyPeople,familySections,familyUnits,familyKindLabels,type Branch,type FamilyUnit} from '@/lib/mahabharata-family';

const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N} ]/gu,'').trim();
const overview=[
 ['ganga',100,0],['shantanu',290,0],['satyavati',480,0],['parashara',670,0],
 ['bhishma',100,1],['chitrangada-kuru',290,1],['vichitravirya',480,1],['vyasa',670,1],
 ['dhritarashtra',290,2],['pandu',670,2],['vidura',860,2],
 ['duryodhana',100,3],['dushasana',290,3],['duhshala',480,3],
] as const;
const W=970,H=510,CW=172,CH=84,top=(row:number)=>14+row*125;
const connectors=[
 {d:'M186 56 H204 M195 56 V111 H100 V139',kind:'birth'},
 {d:'M376 56 H394 M385 56 V111 H290 V139 M385 111 H480 V139',kind:'birth'},
 {d:'M566 56 H584 M575 56 V111 H670 V139',kind:'birth'},
 {d:'M670 223 V244 H290 V264 M670 244 V264 M670 244 H860 V264',kind:'niyoga'},
 {d:'M290 348 V371 H100 V389 M290 371 V389 M290 371 H480 V389',kind:'birth'},
 {d:'M670 348 V389',kind:'dynastic'}
];
function PersonButton({id,selected,onSelect,short=false}:{id:string;selected:string;onSelect:(id:string)=>void;short?:boolean}){
 const p=familyById[id];
 return <button type="button" className={'ftPerson'+(selected===id?' ftSelected':'')} aria-pressed={selected===id} onClick={()=>onSelect(id)}><strong>{p.name}</strong>{!short&&<span>{p.detail}</span>}</button>;
}
function FamilyCard({unit,selected,onSelect}:{unit:FamilyUnit;selected:string;onSelect:(id:string)=>void}){
 const involved=unit.parents.includes(selected)||unit.children.includes(selected);
 return <article className={'ftFamily'+(involved?' ftFamilyActive':'')+(unit.children.length>3||unit.parents.length>3?' ftFamilyWide':'')+' ftFamily-'+unit.kind} id={'family-'+unit.id}>
  <div className="ftFamilyHeader"><h3>{unit.title}</h3><span className={'ftKind ftKind-'+unit.kind}>{familyKindLabels[unit.kind]}</span></div>
  <div className="ftParents">{unit.parents.map(id=><PersonButton key={id} id={id} selected={selected} onSelect={onSelect} short/>)}</div>
  {unit.children.length>0&&<><div className={'ftStem ftStem-'+unit.kind} aria-hidden="true"/><div className={'ftChildren'+(unit.children.length===1?' ftSingle':'')} style={{'--children':unit.children.length} as React.CSSProperties}>{unit.children.map(id=><div className="ftChild" key={id}><PersonButton id={id} selected={selected} onSelect={onSelect} short/></div>)}</div></>}
  <p>{unit.note}</p><Link href={unit.ref} className="ftRead">Read the episode <span aria-hidden="true">→</span></Link>
 </article>;
}
function Overview({selected,onSelect,onBranch,zoom}:{selected:string;onSelect:(id:string)=>void;onBranch:(b:Branch)=>void;zoom:number}){
 return <div className="ftDiagramViewport" tabIndex={0} aria-label="Scrollable Kuru dynasty diagram">
  <div className="ftDiagramSize" style={{width:W*zoom,height:H*zoom}}>
   <div className="ftDiagram" style={{width:W,height:H,transform:'scale('+zoom+')'}}>
    <svg viewBox={'0 0 '+W+' '+H} className="ftLines" aria-hidden="true">
     {connectors.map((e,i)=><path key={i} d={e.d} className={'ftEdge ftEdge-'+e.kind}/>)}
    </svg>
    {overview.map(([id,x,row])=><div key={id} className="ftNode" style={{left:x-CW/2,top:top(row),width:CW,height:CH}}><PersonButton id={id} selected={selected} onSelect={onSelect}/></div>)}
    <div className="ftNode" style={{left:670-CW/2,top:top(3),width:CW,height:CH}}><button type="button" className="ftPerson ftGroup" onClick={()=>onBranch('pandavas')}><strong>Five Pandavas</strong><span>Kunti and Madri’s sons · explore →</span></button></div>
    <span className="ftDiagramNote" style={{left:28,top:484}}>Selected descendants; the detailed family branches below include other parents and siblings.</span>
   </div>
  </div>
 </div>;
}
const branchOf=(id:string):Branch=>familyUnits.find(u=>u.parents.includes(id)||u.children.includes(id))?.branch??'kuru';
const belongs=(id:string,branch:Branch)=>familyUnits.some(u=>u.branch===branch&&(u.parents.includes(id)||u.children.includes(id)));
export function MahabharataFamilyTree({profileLinks}:{profileLinks:Record<string,string>}){
 const [branch,setBranch]=useState<Branch>('kuru');
 const [selected,setSelected]=useState('shantanu');
 const [query,setQuery]=useState('');
 const [zoom,setZoom]=useState(1);
 const [message,setMessage]=useState('');
 const [showResults,setShowResults]=useState(false);
 const person=familyById[selected];
 const units=familyUnits.filter(u=>u.branch===branch);
 const related=familyUnits.filter(u=>u.parents.includes(selected)||u.children.includes(selected));
 const results=useMemo(()=>{const q=normalize(query);return q?familyPeople.filter(p=>normalize([p.name,p.aliases??'',p.detail].join(' ')).includes(q)).sort((a,b)=>Number(!normalize(a.name).startsWith(q))-Number(!normalize(b.name).startsWith(q))):[]},[query]);
 function shareHash(id:string,b:Branch){window.history.replaceState(null,'','#person='+encodeURIComponent(id)+'&branch='+b);}
 function select(id:string,b?:Branch){
  const next=b??(belongs(id,branch)?branch:branchOf(id));
  setSelected(id);setBranch(next);setMessage('');shareHash(id,next);
 }
 function chooseBranch(b:Branch){
  setBranch(b);setMessage('');
  const next=belongs(selected,b)?selected:familyUnits.find(u=>u.branch===b)!.parents[0];
  setSelected(next);shareHash(next,b);
 }
 useEffect(()=>{
  function readHash(){
   const hash=window.location.hash.slice(1);
   const params=new URLSearchParams(hash);
   const id=params.get('person')??hash;
   const b=params.get('branch');
   if(Object.prototype.hasOwnProperty.call(familyById,id)){setSelected(id);setBranch(familySections.some(s=>s.id===b)&&belongs(id,b as Branch)?b as Branch:branchOf(id));}
  }
  readHash();window.addEventListener('hashchange',readHash);
  return()=>window.removeEventListener('hashchange',readHash);
 },[]);
 async function copyLink(){try{await navigator.clipboard.writeText(window.location.origin+window.location.pathname+'#person='+encodeURIComponent(selected)+'&branch='+branch);setMessage('Character link copied.');}catch{setMessage('Use the address bar to copy the selected character’s link.');}}
 function pickResult(id:string){select(id,belongs(id,branch)?branch:branchOf(id));setQuery('');setShowResults(false);document.getElementById('family-person')?.scrollIntoView({block:'nearest',behavior:'smooth'});}
 return <div className="ftExplorer" id="family-explorer">
  <div className="ftToolbar">
   <div className="ftSearchWrap"><label htmlFor="ft-search">Find a family member</label><div className="ftSearchRow"><input id="ft-search" type="search" value={query} placeholder="Try Karna, Arjuna, Kunti…" autoComplete="off" onFocus={()=>setShowResults(true)} onChange={e=>{setQuery(e.target.value);setShowResults(true)}} onKeyDown={e=>{if(e.key==='Enter'&&results.length){e.preventDefault();pickResult(results[0].id)}if(e.key==='Escape')setShowResults(false)}}/>{query&&<button type="button" onClick={()=>{setQuery('');setShowResults(false)}} aria-label="Clear search">Clear</button>}</div>
    {showResults&&query&&<div className="ftResults"><p aria-live="polite">{results.length} {results.length===1?'match':'matches'}</p>{results.length?results.slice(0,12).map(p=><button type="button" key={p.id} onClick={()=>pickResult(p.id)}><strong>{p.name}</strong><span>{p.detail}</span></button>):<p>No match. Try a different spelling.</p>}{results.length>12&&<p>Enter more of the name to narrow the results.</p>}</div>}
   </div>
   <div className="ftToolbarMeta"><span>{familyPeople.length} family entries · {familySections.length} branches</span><button type="button" onClick={copyLink}>Copy character link</button><span className="ftMessage" role="status">{message}</span></div>
  </div>
  <div className="ftTabs" role="group" aria-label="Family branches">{familySections.map(s=><button type="button" className={branch===s.id?'ftTabActive':''} aria-pressed={branch===s.id} key={s.id} onClick={()=>chooseBranch(s.id)}>{s.label}</button>)}</div>
  <div className="ftBranchTitle"><div><h2>{familySections.find(s=>s.id===branch)?.label}</h2><p>{familySections.find(s=>s.id===branch)?.description}</p></div>{branch==='kuru'&&<div className="ftZoom" aria-label="Diagram zoom"><button type="button" onClick={()=>setZoom(z=>Math.max(.65,Math.round((z-.15)*100)/100))} disabled={zoom<=.65} aria-label="Zoom out">−</button><button type="button" onClick={()=>setZoom(1)} aria-label="Reset diagram zoom">{Math.round(zoom*100)}%</button><button type="button" onClick={()=>setZoom(z=>Math.min(1.6,Math.round((z+.15)*100)/100))} disabled={zoom>=1.6} aria-label="Zoom in">+</button></div>}</div>
  {branch==='kuru'&&<><div className="ftLegend"><span><i/> Parentage / selected children</span><span><i className="ftDashed"/> Niyoga</span><span><i className="ftDotted"/> Dynastic relationship</span></div><p className="ftDiagramHelp">Select a name to trace its relationships. Scroll the diagram sideways on a small screen. <button type="button" className="ftJump" onClick={()=>document.getElementById('family-person')?.scrollIntoView({block:'start',behavior:'smooth'})}>View {person.name}’s connections ↓</button></p><Overview selected={selected} onSelect={select} onBranch={chooseBranch} zoom={zoom}/></>}
  <section className="ftPersonPanel" id="family-person" aria-labelledby="ft-person-title">
   <div className="ftPersonIntro"><span className="ftSmall">Selected family entry</span><h3 id="ft-person-title">{person.name}</h3><p>{person.detail}</p>{person.aliases&&<p className="ftAliases">Also known as: {person.aliases}</p>}{profileLinks[selected]&&<Link href={profileLinks[selected]} className="ftProfile">Explore character entry →</Link>}</div>
   <div className="ftConnections"><h4>Family connections</h4>{related.map(u=><div className="ftConnection" key={u.id}><div><strong>{u.title}</strong><small>{familyKindLabels[u.kind]}</small></div><div className="ftConnectionNames">{[...u.parents,...u.children].filter(id=>id!==selected).map(id=><button type="button" key={id} onClick={()=>select(id,u.branch)}>{familyById[id].name}</button>)}</div><button type="button" className="ftJump" onClick={()=>{select(selected,u.branch);setTimeout(()=>document.getElementById('family-'+u.id)?.scrollIntoView({block:'center',behavior:'smooth'}),40)}}>View family →</button></div>)}</div>
  </section>
  <div className="ftFamilyGrid">{units.map(u=><FamilyCard key={u.id} unit={u} selected={selected} onSelect={id=>{select(id);document.getElementById('family-person')?.scrollIntoView({block:'start',behavior:'smooth'});}}/>)}</div>
 </div>;
}
