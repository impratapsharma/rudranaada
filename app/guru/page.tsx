import type {Metadata} from 'next';
import {Heading,Stories,teacher} from '@/components/Edition';
import Link from 'next/link';
import {publishedArticles} from '@/lib/publications';
export const dynamic='force-dynamic';
import {JsonLd} from '@/components/JsonLd';
import {SourcePanel} from '@/components/SourcePanel';
import {hubSources,citationUrls} from '@/lib/source-links';
import {site} from '@/lib/site';

export const metadata:Metadata={title:'Gurus & Guru Bodha',description:'Explore Adi Shankaracharya’s life, teachings and peethams, alongside RudraNāda reflections on the guru, the student, inquiry and spiritual understanding.',alternates:{canonical:'/guru'}};

export default function Page(){
  const guruArticles=publishedArticles().filter(a=>a.category==='Guru Bodha');
  const sources=hubSources.guru??[];
  const citations=citationUrls(sources);
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Guru Bodha',url:site.url+'/guru',description:'RudraNāda reflections on guru, student, inquiry and practice.',citation:citations.length?citations:undefined}}/>
    <Heading name="Guru Bodha" path="/guru" title="Guru Bodha"/>
    <div className="shell edition">
      <div className="illustrated"><img src={teacher} alt="Adi Shankaracharya teaching his disciples under a tree"/>
        <div><h2>Adi Shankaracharya</h2><p>How did a boy from Kalady come to study with Govinda Bhagavatpada on the banks of the Narmada? Traditional biographies tell of his mother Aryamba, a crocodile and the day he asked to take sannyasa.</p>
          <Link className="ink" href="/articles/adi-shankaracharya-life-sannyasa-peethams">Read Shankara’s life story →</Link></div></div>
      <section><h2>Guru parampara</h2>
        <p>In the Advaita tradition, Gaudapada taught Govinda Bhagavatpada, who became Shankara’s guru. Sringeri remembers Sureshwaracharya, a disciple of Shankara, as its first acharya after him.</p>
        <Link className="ink" href="/articles/adi-shankaracharya-life-sannyasa-peethams">Read about Shankara’s disciples and the peethams →</Link></section>
      <section><h2>What can a disciple ask?</h2><p>Arjuna has already argued his case when he asks Krishna to accept him as a disciple. In the fourth chapter, Krishna describes how a student approaches a teacher. Alongside reverence and service he places <em>paripraśna</em>, careful questioning.</p><Link className="ink" href="/articles/guru-bodha-what-does-a-guru-give">The teacher and the student in Gita 4.34 →</Link></section>
      <section><h2>Teachers and teachings</h2><Stories items={guruArticles}/></section>
    </div>
    <SourcePanel sources={sources}/>
  </>
}
