import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {MahabharataCharacterDirectory} from '@/components/MahabharataCharacterDirectory';
import {EditionNotes} from '@/components/EditionNotes';
import {characters,characterPath,charactersUpdatedAt,characterSources,characterEditionNotes} from '@/lib/mahabharata-characters';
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
    <div className="characterHeroLayout"><div><h1>Mahabharata Characters</h1><p className="characterDek">Meet the kings, queens, rishis, warriors and families of the Mahabharata, from the ancestors of the Kuru dynasty to the generations that survive Kurukshetra.</p><a className="characterHeroButton" href="#character-directory">Find a character ↓</a><Link className="characterHubLink" href="/mahabharata/family-tree">Interactive family tree →</Link></div><figure><img src={image} alt="Illustration of Kunti speaking to Karna on the riverbank" width="1180" height="664" fetchPriority="high"/><figcaption>Kunti meets Karna before the war, a moment that reveals the hidden relationship between the rival families.</figcaption></figure></div>
  </header>
  <div className="shell characterMain">
    <MahabharataCharacterDirectory referenceLinks={Object.fromEntries(characters.map(c=>[c.slug,c.refs.map(([book,episode,anchor])=>c.kind==='catalogue'?'/mahabharata/parvas/adi-parva#births':characterParvaHref(book,c.slug,episode,anchor)??parvaDirectoryPath+'#'+parvaBooks[book-1].slug)]))}/>
    <section className="characterContinue"><h2>Continue reading</h2><ul><li><Link href={parvaDirectoryPath}>Read the Mahabharata Parvas in order</Link></li><li><Link href="/mahabharata/family-tree">Interactive family tree and Kuru succession</Link></li><li><Link href="/bhagavad-gita">The Bhagavad Gita</Link></li><li><Link href="/articles/karna-mahabharata-story-text-popular-retellings">Karna: the text and popular retellings</Link></li></ul></section>
    <EditionNotes sources={characterSources} notes={characterEditionNotes}/>
  </div>
</div>}
