import {Heading} from '@/components/Edition';
import type {Metadata} from 'next';
import {music,fullSongs,shorts} from '@/lib/content';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {MusicCatalogue} from '@/components/MusicCatalogue';
import {site} from '@/lib/site';

export const metadata:Metadata={title:'Original Devotional Music',description:'Listen to RudraNāda songs, chants, meditations and epic music inspired by the Mahabharata, Ramayana, Shiva, Krishna, Devi, Hanuman and more.',alternates:{canonical:'/music'}};

export default function Page(){return <>
  <Heading name="Music" path="/music" title="Devotional music">
    <p>Play a song here or open its cover for lyrics and background where available. <a className="ink" href={site.youtube}>RudraNāda on YouTube ↗</a></p>
  </Heading>
  <section className="shell edition"><MusicCatalogue entries={music}/></section>
</>}
