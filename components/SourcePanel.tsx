import {EditionNotes} from '@/components/EditionNotes';
import type {SourceLike} from '@/lib/source-links';

export function SourcePanel({sources}:{sources:SourceLike[]}){
  return sources.length?<div className="shell"><EditionNotes sources={sources}/></div>:null;
}
