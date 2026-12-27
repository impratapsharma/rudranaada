import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {MahabharataCharacterDirectory} from '@/components/MahabharataCharacterDirectory';
import {SourcePanel} from '@/components/SourcePanel';
import {characters,characterPath,charactersUpdatedAt,characterSources} from '@/lib/mahabharata-characters';
import {characterParvaHref,parvaDirectoryPath,parvaBooks} from '@/lib/mahabharata-parvas';
import {site} from '@/lib/site';

const title=`Mahabharata Characters: ${characters.length} Names & Stories`;
const description=`Explore ${characters.length} Mahabharata character entries, from the Pandavas and Kauravas to Krishna, Karna, Draupadi, Bhishma and their families. Search names, relationships and key Parvas.`;
const image='/images/edition/kunti-karna.webp';
export const metadata:Metadata={title,description,alternates:{canonical:characterPath,types:{'text/markdown':'/markdown/mahabharata/characters'}},robots:{index:true,follow:true},openGraph:{title,description,type:'website',url:site.url+characterPath,images:[{url:image,alt:'Kunti meets Karna on the riverbank'}]},twitter:{card:'summary_large_image',title,description,images:[image]}};

export default function Page(){return <div className="characterPage">
  <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:site.url+characterPath,dateModified:charactersUpdatedAt,inLanguage:'en-IN',isPartOf:{'@type':'CollectionPage',name:'Mahabharata',url:site.url+'/mahabharata'},mainEntity:{'@type':'ItemList',numberOfItems:characters.length,itemListElement:characters.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,url:site.url+characterPath+'#'+c.slug}))},citation:characterSources.map(s=>s.href)}}/>
  <header className="shell characterHero">
    <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Characters',href:characterPath}]}/>
    <div className="characterHeroLayout"><div><h1>Mahabharata Characters</h1><p className="characterDek">From the Kuru kings and the five Pandavas to the women, teachers and warriors who shape their story. Explore {characters.length} entries, from ancestral kings and sages to the Nagas, allied kingdoms and the Kaurava family roster.</p><a className="characterHeroButton" href="#character-directory">Find a character ↓</a><Link className="characterHubLink" href="/mahabharata">Read the Mahabharata guide →</Link></div><figure><img src={image} alt="Illustration of Kunti speaking to Karna on the riverbank" width="1180" height="664" fetchPriority="high"/><figcaption>Kunti meets Karna before the war, a moment that reveals the hidden relationship between the rival families.</figcaption></figure></div>
  </header>
  <div className="shell characterMain">
    <p className="characterNote"><strong>Reading the directory:</strong> This growing directory contains {characters.filter(c=>!c.kind).length} narrative profiles and {characters.filter(c=>c.kind==='catalogue').length} Kaurava name records. Some records are variant readings, not necessarily distinct people. The profiles summarise the epic in our own words. References lead to the relevant RudraNāda reading guides where available; books not yet written link to the reading order. Precise Kaurava roster citations are preserved. Sanskrit names, common spellings and Parva references help you explore the text. This is not yet an exhaustive index.</p>
    <MahabharataCharacterDirectory referenceLinks={Object.fromEntries(characters.map(c=>[c.slug,c.refs.map(([book,episode])=>c.kind==='catalogue'?'/mahabharata/parvas/adi-parva#births':characterParvaHref(book,c.slug,episode)??parvaDirectoryPath+'#'+parvaBooks[book-1].slug)]))}/>
    <section className="characterContinue"><h2>Continue reading</h2><ul><li><Link href={parvaDirectoryPath}>Read the Mahabharata Parvas in order</Link></li><li><Link href="/mahabharata#family">The Kuru family and its line of succession</Link></li><li><Link href="/mahabharata#parvas">All 18 Parvas of the Mahabharata</Link></li><li><Link href="/bhagavad-gita">The Bhagavad Gita</Link></li><li><Link href="/articles/karna-mahabharata-story-text-popular-retellings">Karna: the text and popular retellings</Link></li></ul></section>
  </div>
  <SourcePanel sources={characterSources}/>
</div>}
