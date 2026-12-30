import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {EditionNotes} from '@/components/EditionNotes';
import {MahabharataFamilyTree} from '@/components/MahabharataFamilyTree';
import {characterBySlug,characterPath} from '@/lib/mahabharata-characters';
import {familyTreePath,familyTreeUpdatedAt,familyPeople,familySections,familyUnits,familySources,familyById,familyKindLabels} from '@/lib/mahabharata-family';
import {site} from '@/lib/site';
import './family-tree.css';

const title='Mahabharata Family Tree: Explore the Kuru Dynasty, Pandavas & Kauravas';
const description='Explore an interactive Mahabharata family tree with six branches, from Shantanu and Vyasa to the Pandavas, Kauravas, Karna, Krishna, Abhimanyu and Parikshit. Search names and trace family relationships.';
export const metadata:Metadata={title,description,alternates:{canonical:familyTreePath},robots:{index:true,follow:true},openGraph:{title,description,type:'website',url:site.url+familyTreePath,images:[{url:'/images/edition/kunti-karna.webp',alt:'Kunti meets Karna'}]},twitter:{card:'summary_large_image',title,description,images:['/images/edition/kunti-karna.webp']}};
const profileLinks:Record<string,string>=Object.fromEntries(familyPeople.filter(p=>characterBySlug[p.id]).map(p=>[p.id,characterPath+'#'+p.id]));
profileLinks['other-kauravas']=characterPath+'#group-roster';

export default function Page(){return <article className="ftPage shell">
 <JsonLd data={{'@context':'https://schema.org','@type':'WebPage',name:title,description,url:site.url+familyTreePath,dateModified:familyTreeUpdatedAt,inLanguage:'en',isAccessibleForFree:true,isPartOf:{'@type':'CollectionPage',name:'Mahabharata',url:site.url+'/mahabharata'},citation:familySources.map(s=>s.href)}}/>
 <header className="ftHero">
  <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Family tree',href:familyTreePath}]}/>
  <h1>Mahabharata Family Tree</h1>
  <p className="ftDek">One family, many kingdoms. Follow the line of the Kurus from Shantanu and Bhishma to the Pandavas and Kauravas, and discover how Karna, Krishna and the next generation fit into the epic.</p>
  <p className="ftHeroLinks"><Link href="/mahabharata/characters">Character encyclopedia →</Link><Link href="/mahabharata/parvas">Read all 18 Parvas →</Link><a href="#family-reference">Text reference ↓</a></p>
 </header>
 <MahabharataFamilyTree profileLinks={profileLinks}/>
 <section className="ftReading">
  <h2>Understanding the relationships</h2>
  <div className="ftReadingGrid">
   <div><h3>Why are the Pandavas and Kauravas cousins?</h3><p>Dhritarashtra and Pandu are brothers born through niyoga to Vichitravirya’s widows, Ambika and Ambalika. Their respective royal households give rise to the Kaurava siblings and the five Pandavas. The epic distinguishes Pandu’s dynastic fatherhood from the divine parentage narrated for his sons.</p><Link href="/mahabharata/parvas/adi-parva#succession">The succession of the Kurus →</Link></div>
   <div><h3>How is Karna related to the Pandavas?</h3><p>Karna is born to Kunti through Surya before she marries Pandu. He is the elder maternal half-brother of Yudhishthira, Bhima and Arjuna. Adhiratha and Radha raise him; those relationships matter just as much to his story.</p><Link href="/articles/karna-mahabharata-story-text-popular-retellings">Read Karna’s story →</Link></div>
   <div><h3>How is Krishna related to Arjuna?</h3><p>Kunti and Vasudeva are siblings, making Krishna and the royal household of the Pandavas cousins. Arjuna also marries Subhadra, Krishna’s sister. Abhimanyu is their son.</p><Link href="/mahabharata/arjuna-wives-and-children">Arjuna’s four marriages →</Link></div>
   <div><h3>Who carries the Kuru dynasty forward?</h3><p>Abhimanyu and Uttara’s son Parikshit survives the devastation of the war and inherits the throne after the Pandavas. His son Janamejaya is the king at whose sacrifice the epic is recited by Vaishampayana.</p><Link href="/mahabharata/parvas/ashvamedhika-parva">Read the Ashvamedhika Parva →</Link></div>
  </div>
 </section>
 <section id="family-reference" className="ftReading ftReference">
  <h2>Family relationships at a glance</h2>
  <p>Expand a branch for the text version of the tree. This reference includes selected named individuals, divine beings, and collective or unnamed entries where the narrative calls for them.</p>
  {familySections.map(s=><details key={s.id}><summary>{s.label} <span>{familyUnits.filter(u=>u.branch===s.id).length} family connections</span></summary><dl>{familyUnits.filter(u=>u.branch===s.id).map(u=><div key={u.id}><dt>{u.title} · {familyKindLabels[u.kind]}</dt><dd>{u.parents.map(id=>profileLinks[id]?<Link key={id} href={profileLinks[id]}>{familyById[id].name}</Link>:<span key={id}>{familyById[id].name}</span>).reduce<React.ReactNode[]>((acc,el,i)=>i?[...acc,' · ',el]:[el],[])}{u.children.length>0&&<> <span aria-hidden="true">→</span> {u.children.map(id=>profileLinks[id]?<Link key={id} href={profileLinks[id]}>{familyById[id].name}</Link>:<span key={id}>{familyById[id].name}</span>).reduce<React.ReactNode[]>((acc,el,i)=>i?[...acc,' · ',el]:[el],[])}</>}<p>{u.note} <Link href={u.ref}>Read the episode →</Link></p></dd></div>)}</dl></details>)}
 </section>
 <EditionNotes sources={familySources} notes={['The tree is a selected narrative genealogy, not an exhaustive census of every character or dynasty. Ancestral lines marked “Ancestral line” omit intervening generations. Parentage, divine birth, the succession practice of niyoga, foster relationships, marriages and siblings are distinguished rather than treated as interchangeable.','The sons of Draupadi are named according to the later Adi Parva account (Ganguli, Section CCXXIII); earlier catalogues use variant names, especially for Arjuna’s and Sahadeva’s sons. The Kaurava roster includes variant spellings and repetitions. The tree represents the relationships described in the epic and traditional accounts; it is not a claim of independently established historical genealogy.']}/>
 <p className="ftEnd"><Link href="/mahabharata">← Mahabharata library</Link><Link href="/mahabharata/characters">Explore the character encyclopedia →</Link></p>
 </article>;}
