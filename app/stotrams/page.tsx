import {hymns,hymnUrl} from '@/lib/hymns';
import {languages,readerMeta} from '@/lib/recitation';
import styles from './library.module.css';
import type {Metadata} from 'next';
import {Heading,ScriptLinks,temple} from '@/components/Edition';
import Link from 'next/link';

export const metadata:Metadata={
  title:'Stotrams in English, Telugu, Hindi & Kannada',
  description:'Read Vishnu, Lalita and Shiva Sahasranama, Hanuman Chalisa, Aditya Hrudayam, Soundarya Lahari, Shiva Tandava and Kanakadhara in four scripts, with meanings.',
  alternates:{canonical:'/stotrams'},
  robots:{index:true,follow:true}
};

export default function Page(){return <>
  <Heading name="Stotrams" path="/stotrams" title="Stotrams and devotional hymns"/>
  <div className="shell edition"><div className="illustrated">
    <img src={temple} alt="A temple courtyard seen through a carved stone doorway"/>
    <div><h2><Link href="/stotrams/vishnu-sahasranama">Sri Vishnu Sahasranama</Link></h2><p>Bhishma recites the thousand names of Sri Vishnu in answer to Yudhishthira. The recitation opens with prayers, viniyoga and dhyāna, followed by the 108 verses and the phalaśruti.</p>
      <ScriptLinks/><Link className="ink" href="/articles/vishnu-sahasranama-origin-bhishma-yudhishthira">Why did Bhishma recite the thousand names? →</Link></div>
    </div>
    <div className={styles.library}>
      {hymns.map(h=><section key={h.slug}>
        <h2><Link href={hymnUrl(h.slug)}>{h.title}</Link></h2>
        <p>{h.introduction}</p>
        <nav className="scriptLinks" aria-label={h.title+' scripts'}>{languages.map(s=>
          <Link key={s} href={hymnUrl(h.slug,s)}>{readerMeta[s].nativeLabel}</Link>)}</nav>
        <Link className="ink" href={h.related}>{h.link} →</Link>
      </section>)}
    </div>
  </div></>}
