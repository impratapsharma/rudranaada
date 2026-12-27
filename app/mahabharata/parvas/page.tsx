import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {ParvaDirectory} from '@/components/MahabharataParvas';
import {parvaBooks,parvaGuides,parvaDirectoryPath,parvasUpdatedAt} from '@/lib/mahabharata-parvas';
import {site} from '@/lib/site';

const title='The 18 Parvas of the Mahabharata: Read the Epic in Order';
const description='Explore the eighteen books of the Mahabharata in reading order, with detailed, source-aware guides to the stories, Upaparvas, characters and teachings.';
export const metadata:Metadata={title,description,alternates:{canonical:parvaDirectoryPath,types:{'text/markdown':'/markdown/mahabharata/parvas'}},robots:{index:true,follow:true},openGraph:{title,description,url:site.url+parvaDirectoryPath,type:'website'}};
export default function Page(){return <article className="ramayanaGuide parvaGuide">
 <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:site.url+parvaDirectoryPath,dateModified:parvasUpdatedAt,mainEntity:{'@type':'ItemList',numberOfItems:parvaGuides.length,itemListElement:parvaGuides.map(g=>({'@type':'ListItem',position:g.book,name:parvaBooks[g.book-1].name,url:site.url+parvaDirectoryPath+'/'+g.slug}))}}}/>
 <header className="guideHero shell"><Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'18 Parvas',href:parvaDirectoryPath}]}/><h1>The 18 Parvas of the Mahabharata</h1><p className="guideDek">Follow the epic from its opening narration in Naimisharanya to the Pandavas’ final journey. Read the stories in sequence, explore the families and trace the passages that connect one book to the next.</p><nav className="parvaStart"><Link className="characterHeroButton" href={parvaDirectoryPath+'/adi-parva'}>Begin with Adi Parva →</Link><Link href="/mahabharata/characters" className="ink">Character encyclopedia →</Link></nav></header>
 <div className="shell parvaDirectoryWrap"><p className="guideEdition"><strong>Reading order.</strong> The first {parvaGuides.length} detailed guides are available. The remaining books are listed in sequence as the library grows. The guides are original narrative retellings, not a Sanskrit verse-by-verse edition.</p><ParvaDirectory/></div>
 </article>}
