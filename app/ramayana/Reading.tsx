import Link from 'next/link'
import './reading.css'
export const paths=[
 ['characters','Character guide'],['family-tree','Family tree'],['four-marriages','Four weddings at Mithila'],['war-in-lanka','The war in Lanka'],['educators','For teachers']
]
export function Explore(){return <nav className="scriptLinks rpRow" aria-label="Explore the Ramayana">{paths.map(([path,title])=><Link key={path} href={'/ramayana/'+path}>{title}</Link>)}</nav>}
export function Reading({title,children}:{title:string;children:React.ReactNode}){
 return <article className="shell rpRead"><Link className="ink" href="/ramayana">← Valmiki Ramayana</Link><h1>{title}</h1>{children}
 <details><summary>Edition notes and sources</summary><p>Scene links lead to the seven Kanda guides, where the chapter maps and edition notes identify each passage. The first six books follow the Sanskrit and English texts at ValmikiRamayan.net. Uttara Kanda follows the received narrative, with a separate discussion of its textual history. Family links show selected relationships. Janaka is Sita’s father by upbringing.</p><Link className="ink" href="/ramayana#sources">Sources for the seven books →</Link></details><Explore/></article>
}
