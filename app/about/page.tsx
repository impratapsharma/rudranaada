import {Heading,chariot} from '@/components/Edition';
import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {QuickAnswer} from '@/components/QuickAnswer';
import {FaqSection} from '@/components/FaqSection';
import {getHubEnhancement} from '@/lib/hub-enhancements';

export const metadata:Metadata={title:'About RudraNāda',description:'Why RudraNāda brings devotional music, Indian epics, sacred stories and reflective writing together.',alternates:{canonical:'/about'}};

export default function Page(){const enhancement=getHubEnhancement('about');return <>
  <Heading name="About" path="/about" title="About RudraNāda"/>
  <div className="shell edition"><div className="illustrated">
    <img src={chariot} alt="Krishna and Arjuna in the chariot"/>
    <div><p>RudraNāda is an independent devotional music and storytelling project founded by <Link className="ink" href="/authors/pratap">Pratap Sharma</Link>.</p>
    <p>Take <Link className="ink" href="/music/uth-parth">Uth Parth</Link>. The song imagines Krishna calling to Arjuna on the battlefield. Our <Link className="ink" href="/bhagavad-gita">Bhagavad Gita guide</Link> takes you to their conversation in the Mahabharata.</p>
    <p>You can also browse the <Link className="ink" href="/music">recordings</Link>, read the <Link className="ink" href="/articles">stories</Link> or choose a script for <Link className="ink" href="/stotrams">recitation</Link>.</p></div></div>
    <section><h2>How we use sources</h2><p>Our guides identify the Sanskrit text, commentary or regional telling behind each account. Our song lyrics and illustrations are creative interpretations. You’ll find references at the end of the guides.</p></section>
    <FaqSection items={enhancement.faq}/></div>
</>}
