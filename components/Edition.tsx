import Link from 'next/link';
import {deityHubs,type Article} from '@/lib/content';
import {vaikunthaEkadashiArticle} from '@/lib/vaikuntha-ekadashi-article';
import {Breadcrumbs} from './Breadcrumbs';
import {deityProfiles} from '@/lib/deity-content';

export const chariot='/images/articles/vaikuntha-ekadashi/krishna-arjuna.webp';
export const forest='/images/edition/kishkindha.webp';
export const teacher='/images/gurus/adi-shankaracharya-teaching.webp';
export const temple='/images/articles/vaikuntha-ekadashi/vaikuntha-dwaram.webp';
export function Heading({name,path,title,children}:{name:string;path:string;title:string;children?:React.ReactNode}){
  return <header className="editionHead shell"><Breadcrumbs items={[{label:name,href:path}]}/><h1>{title}</h1>{children}</header>
}
export function Portrait({slug}:{slug:string}){
  const i=['krishna','shiva','devi','hanuman','narasimha','parashurama'].indexOf(slug);
  return <span aria-hidden="true" className="portrait" style={{backgroundPosition:(i%3)*50+'% '+Math.floor(i/3)*100+'%'}}/>
}
export function Gallery({expanded=false}:{expanded?:boolean}){
  return <div className={expanded?'portraits fullGallery':'portraits'}>{deityHubs.map(d=>
    <Link key={d.slug} href={'/deities/'+d.slug}><Portrait slug={d.slug}/><div><h3>{d.name}</h3>{expanded&&<p>{deityProfiles[d.slug].intro}</p>}</div></Link>)}</div>
}
export function ScriptLinks(){
  return <div className="scriptLinks">{[['','English (Roman)'],['/telugu','తెలుగు'],['/hindi','देवनागरी'],['/kannada','ಕನ್ನಡ']].map(([path,name])=><Link key={name} href={'/stotrams/vishnu-sahasranama'+path}>{name}</Link>)}</div>
}
export function Stories({items}:{items:Article[]}){
  return <div className="storyList">{items.map(a=><Link href={'/articles/'+a.slug} key={a.slug}>
    {a.featuredImage&&<img src={a.featuredImage.src} loading="lazy" alt="" width="160" height="90"/>}
    <div><small>{a.category} · {a.readingMinutes} min</small><h3>{a.title}</h3></div>
  </Link>)}</div>
}
export function Picks({items}:{items:Article[]}){
  const picks=[
    ['krishna-rasa-lila-meaning-sharad-purnima','Krishna’s flute on the night of Sharad Purnima'],
    ['adi-shankaracharya-life-sannyasa-peethams','How Adi Shankara found his guru on the banks of the Narmada'],
    ['vaikuntha-ekadashi','Why temples open the Vaikuntha Dwaram on Ekadashi']
  ];
  return <div className="picks">{picks.map(([slug,title])=>{
    const a=slug===vaikunthaEkadashiArticle.slug?vaikunthaEkadashiArticle:items.find(item=>item.slug===slug);
    return a&&<Link key={slug} href={(a.category==='Festivals'?'/festivals/':'/articles/')+slug}>
      {a.featuredImage&&<img src={a.featuredImage.src} loading="lazy" alt="" width="640" height="360"/>}
      <small>{a.category} · {a.readingMinutes} min</small><h3>{title}</h3>
    </Link>
  })}</div>
}
