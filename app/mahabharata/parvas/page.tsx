import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {ParvaDirectory} from '@/components/MahabharataParvas';
import {parvaBooks,parvaGuides,parvaDirectoryPath,parvasUpdatedAt} from '@/lib/mahabharata-parvas';
import {site} from '@/lib/site';

const title='The 18 Parvas of the Mahabharata: Read the Epic in Order';
const description='Explore the eighteen books of the Mahabharata in reading order, with stories of the royal families, Upaparvas, characters and teachings.';
export const metadata:Metadata={title,description,alternates:{canonical:parvaDirectoryPath,types:{'text/markdown':'/markdown/mahabharata/parvas'}},robots:{index:true,follow:true},openGraph:{title,description,url:site.url+parvaDirectoryPath,type:'website'}};
export default function Page(){return <article className="ramayanaGuide parvaGuide">
 <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:site.url+parvaDirectoryPath,dateModified:parvasUpdatedAt,mainEntity:{'@type':'ItemList',numberOfItems:parvaGuides.length,itemListElement:parvaGuides.map(g=>({'@type':'ListItem',position:g.book,name:parvaBooks[g.book-1].name,url:site.url+parvaDirectoryPath+'/'+g.slug}))}}}/>
 <header className="guideHero shell"><Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'18 Parvas',href:parvaDirectoryPath}]}/><h1>The 18 Parvas of the Mahabharata</h1><p className="guideDek">From the gathering of sages in Naimisharanya to the Pandavas’ final journey, the Mahabharata unfolds across eighteen books.</p><nav className="parvaStart"><Link className="characterHeroButton" href={parvaDirectoryPath+'/adi-parva'}>Begin with Adi Parva →</Link><Link href="/mahabharata/characters" className="ink">Mahabharata characters →</Link><Link href="/mahabharata/family-tree" className="ink">Family tree →</Link><Link href="/mahabharata/educators" className="ink">Educator resources →</Link></nav></header>
 <div className="shell parvaDirectoryWrap"><ParvaDirectory/></div>
 </article>}
