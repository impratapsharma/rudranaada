import Link from 'next/link';
import {publishedArticles} from '@/lib/publications';
import {getMusic} from '@/lib/music';
import {MusicCard} from '@/components/MusicCard';
import {UpcomingFestivals} from '@/components/UpcomingFestivals';
import {chariot,forest,Gallery,Picks,Stories,ScriptLinks} from '@/components/Edition';
import {Player} from '@/components/Player';
import {Verse} from '@/components/Verse';
export const dynamic='force-dynamic';

export default function Home(){
  const articles=publishedArticles();
  return <>
    <header className="shell front">
      <div><Link className="rubric" href="/mahabharata">Mahabharata</Link>
        <h1>Krishna and Arjuna at Kurukshetra</h1>
        <p>Arjuna asks Krishna to take his chariot between the two armies. When he sees Bhishma and Drona across the field, his bow begins to slip from his hand.</p>
        <Link className="ink" href="/bhagavad-gita">Read the Bhagavad Gita guide →</Link>
      </div>
      <div><Player song={getMusic('uth-parth')!} art={chariot} alt="Krishna speaking to Arjuna in the chariot at Kurukshetra"/>
        <div className="credit"><Link href="/music/uth-parth">Uth Parth · Lyrics and meaning</Link><Link href="/music">All songs →</Link></div>
      </div>
    </header>
    <Verse/>
    <div className="shell edition">
      <section><h2>Featured stories <Link href="/articles">All stories →</Link></h2><Picks items={articles}/></section>
      <section className="epics">
        <Link href="/mahabharata"><img loading="lazy" src="/images/edition/kunti-karna.webp" alt="Kunti and Karna by the river"/><h2>Mahabharata</h2><p>The Kuru family, the eighteen Parvas and the war at Kurukshetra →</p></Link>
        <Link href="/ramayana"><img loading="lazy" src={forest} alt="Hanuman meeting Rama and Lakshmana"/><h2>Ramayana</h2><p>Follow Rama, Sita and Lakshmana through the seven Kandas →</p></Link>
      </section>
      <section><h2>Devotional music <Link href="/music">Music library →</Link></h2><div className="grid3">{['mahakali','ram-naam','krishna-flute-meditation'].map(slug=><MusicCard entry={getMusic(slug)!} key={slug}/>)}</div></section>
      <section><h2>Upcoming festivals <Link href="/festivals/2027">2027 calendar →</Link></h2><UpcomingFestivals limit={3}/></section>
      <section><h2>Deities <Link href="/deities">View all →</Link></h2><Gallery/></section>
      <section className="readingPair"><div><h2>Vishnu Sahasranama</h2><ScriptLinks/><Link href="/stotrams">Stotrams →</Link></div>
        <div><h2>Mantras</h2><p lang="sa">ॐ नमः शिवाय</p><Link href="/mantras">Listen and read the meanings →</Link></div></section>
      <section><h2>Latest stories <Link href="/articles">Browse the archive →</Link></h2><Stories items={articles.slice(0,6)}/></section>
      <section className="editorNote"><h2>About RudraNāda</h2><div><p>I started RudraNāda to share the stories behind the songs we make. If you’ve wondered where a line comes from, you’ll find the verse and the story here alongside the music.</p>
      <Link href="/authors/pratap">Pratap Sharma, founder and editor</Link> · <Link href="/about">About the project →</Link></div></section>
    </div>
  </>
}
