import type {Metadata} from 'next';
import {Heading} from '@/components/Edition';
import {ChantLibrary} from '@/components/Explore';
import Link from 'next/link';
import {fullSongs} from '@/lib/content';
import {MusicCard} from '@/components/MusicCard';
import {JsonLd} from '@/components/JsonLd';
import {SourcePanel} from '@/components/SourcePanel';
import {hubSources,citationUrls} from '@/lib/source-links';
import {site} from '@/lib/site';

export const metadata:Metadata={title:'Mantras, Stotras & Sacred Sound',description:'Understand the difference between mantra, stotra, nāma-japa and mahāvākya, and listen to RudraNāda sacred-sound recordings with context.',alternates:{canonical:'/mantras'},robots:{index:true,follow:true}};

const featuredSlugs=['kalabhairava-ashtakam','om-namo-narayanaya','om-namo-narayanaya-meditation','om-namah-shivaya-meditation','ram-naam','aham-brahmasmi'];

export default function Page(){
  const releases=fullSongs.filter(v=>featuredSlugs.includes(v.slug));
  const sources=hubSources.mantras??[];
  const citations=citationUrls(sources);
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Mantras, Stotras & Sacred Sound',url:site.url+'/mantras',description:'RudraNāda guides to mantra, stotra, nāma-japa and sacred sound.',citation:citations.length?citations:undefined}}/>
    <Heading name="Mantras" path="/mantras" title="Mantras and their meanings"/>
    <div className="shell edition">
      <ChantLibrary songs={releases}/>
      <section><h2>Mahamrityunjaya Mantra</h2><p>What does a ripening fruit have to do with a prayer to Tryambaka?</p>
      <Link className="ink" href="/articles/mahamrityunjaya-mantra-meaning-rigveda-tryambakam">Read Rigveda 7.59.12 and its meaning →</Link></section>
      <section><h2>Mantra, stotra, nāma-japa and mahāvākya</h2><p>Oṃ Namaḥ Śivāya is a mantra, a sacred utterance used in worship. A stotra praises a deity in verse, as the Kālabhairavāṣṭakam praises Bhairava.</p><p>Repeating the name Rāma is nāma-japa. A mahāvākya expresses a teaching from the Upanishads. One example is Ahaṃ Brahmāsmi, “I am Brahman.”</p><Link className="ink" href="/stotrams">Read Sanskrit stotrams →</Link></section>
    </div>
    <SourcePanel sources={sources}/>
  </>
}
