import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {MahabharataCharacterDirectory} from '@/components/MahabharataCharacterDirectory';
import {SourcePanel} from '@/components/SourcePanel';
import {characters,characterPath,charactersUpdatedAt,characterSources} from '@/lib/mahabharata-characters';
import {site} from '@/lib/site';

const title='Mahabharata Characters: 50 Names, Families & Stories';
const description=`Explore ${characters.length} important Mahabharata characters, from the Pandavas and Kauravas to Krishna, Karna, Draupadi, Bhishma and their families. Search names, relationships and key Parvas.`;
const image='/images/edition/kunti-karna.webp';
export const metadata:Metadata={title,description,alternates:{canonical:characterPath,types:{'text/markdown':'/markdown/mahabharata/characters'}},robots:{index:true,follow:true},openGraph:{title,description,type:'website',url:site.url+characterPath,images:[{url:image,alt:'Kunti meets Karna on the riverbank'}]},twitter:{card:'summary_large_image',title,description,images:[image]}};

export default function Page(){return <div className="characterPage">
  <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:site.url+characterPath,dateModified:charactersUpdatedAt,inLanguage:'en-IN',isPartOf:{'@type':'CollectionPage',name:'Mahabharata',url:site.url+'/mahabharata'},mainEntity:{'@type':'ItemList',numberOfItems:characters.length,itemListElement:characters.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,url:site.url+characterPath+'#'+c.slug}))},citation:characterSources.map(s=>s.href)}}/>
  <header className="shell characterHero">
    <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Characters',href:characterPath}]}/>
    <div className="characterHeroLayout"><div><h1>Mahabharata Characters</h1><p className="characterDek">From the Kuru kings and the five Pandavas to the women, teachers and warriors who shape their story. Explore {characters.length} principal figures, their relationships and the episodes that make them important.</p><a className="characterHeroButton" href="#character-directory">Find a character ↓</a><Link className="characterHubLink" href="/mahabharata">Read the Mahabharata guide →</Link></div><figure><img src={image} alt="Illustration of Kunti speaking to Karna on the riverbank" width="1180" height="664" fetchPriority="high"/><figcaption>Kunti meets Karna before the war, a moment that reveals the hidden relationship between the rival families.</figcaption></figure></div>
  </header>
  <div className="shell characterMain">
    <p className="characterNote"><strong>Reading the directory:</strong> This is the first collection of principal figures, not a complete list of every person named in the epic. The profiles summarise the narrative in our own words. Sanskrit names and common spellings are included to help you find them. Reading references identify the Parva and episode; details and numbering can differ across textual traditions.</p>
    <MahabharataCharacterDirectory/>
    <section className="characterContinue"><h2>Continue reading</h2><ul><li><Link href="/mahabharata#family">The Kuru family and its line of succession</Link></li><li><Link href="/mahabharata#parvas">All 18 Parvas of the Mahabharata</Link></li><li><Link href="/bhagavad-gita">The Bhagavad Gita</Link></li><li><Link href="/articles/karna-mahabharata-story-text-popular-retellings">Karna: the text and popular retellings</Link></li></ul></section>
  </div>
  <SourcePanel sources={characterSources}/>
</div>}
