'use client';
import {useEffect,useState} from 'react';
import type {MusicEntry} from '@/lib/music';
import {formatDuration,getDisplayTitle} from '@/lib/music-format';
type Song=Pick<MusicEntry,'videoId'|'slug'|'title'|'durationSeconds'|'youtubeUrl'>;
export function Player({song,art,alt,queue}:{song:Song;queue?:string[];art?:string;alt?:string}){
  const [playing,setPlaying]=useState(false);
  const title=getDisplayTitle(song.slug,song.title);
  useEffect(()=>{
    const pause=()=>setPlaying(false);
    window.addEventListener('rudra:play',pause);
    return ()=>window.removeEventListener('rudra:play',pause);
  },[]);
  return <div className={art?'coverPlayer':'trackPlayer'}>
    {playing?<div className="playing">
      <iframe src={'https://www.youtube-nocookie.com/embed/'+song.videoId+'?autoplay=1&playsinline=1'+(queue?'&playlist='+queue.join(','):'')} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
      <div><button onClick={()=>setPlaying(false)}>Close player</button><a href={song.youtubeUrl}>Watch on YouTube ↗</a></div>
    </div>:<button type="button" onClick={()=>{window.dispatchEvent(new Event('rudra:play'));setPlaying(true)}}>
      {art&&<img src={art} alt={alt||''} fetchPriority="high" width="1200" height="675"/>}
      <span className="playLabel"><span aria-hidden="true"><svg width="14" height="16" viewBox="0 0 14 16"><path d="M1 1 L13 8 L1 15Z" fill="currentColor"/></svg></span> Play {queue?'all '+(queue.length+1):art?title:''} {!queue&&<small>{formatDuration(song.durationSeconds)}</small>}</span>
    </button>}
  </div>
}
