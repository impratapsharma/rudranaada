import type {ReactNode} from 'react';
import Link from 'next/link';
import {resolveSourceHref,type SourceLike} from '@/lib/source-links';

function References({items}:{items:SourceLike[]}){
  return <ul className="editionReferences">{items.map(source=>{
    const href=resolveSourceHref(source);
    return <li key={source.label}>{href?<a href={href} target="_blank" rel="noreferrer">{source.label} ↗</a>:<strong>{source.label}</strong>}{source.note&&<p>{source.note}</p>}</li>;
  })}</ul>;
}

export function EditionNotes({sources,notes=[],furtherReading=[],children}:{sources:SourceLike[];notes?:string[];furtherReading?:SourceLike[];children?:ReactNode}){
  return <details className="editionNotes" id="sources">
    <summary>Edition notes and sources</summary>
    <div className="editionNotesBody">
      {notes.map(note=><p key={note}>{note}</p>)}
      {sources.length>0&&<References items={sources}/>}
      {furtherReading.length>0&&<><h3>Further reading</h3><References items={furtherReading}/></>}
      {children}
      <p><Link href="/about#editorial-method">RudraNāda’s editorial approach</Link></p>
    </div>
  </details>;
}
