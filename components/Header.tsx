'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useRef} from 'react';
import Link from 'next/link';
import {site} from '@/lib/site';

const nav=[
  ['Stories','/articles'],
  ['Mahabharata','/mahabharata'],
  ['Ramayana','/ramayana'],
  ['Festivals','/festivals'],
  ['Deities','/deities'],
  ['Guru','/guru'],
  ['Mantras','/mantras'],
  ['Stotrams','/stotrams'],
  ['Music','/music']
];

export function Header(){
  const path=usePathname();
  const menu=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{if(menu.current)menu.current.open=false},[path]);
  return <header className="siteHeader">
  <div className="shell headerInner">
    <Link className="brand brandLogo" href="/" aria-label="RudraNāda home"><img src="/rudranaada-logo.svg" alt="RudraNāda"/></Link>

    <nav className="desktopNav" aria-label="Primary navigation">
      <ul className="navList">{nav.map(([label,href])=><li key={href}><Link aria-current={path===href?'page':undefined} href={href}>{label}</Link></li>)}</ul>
    </nav>

    <a className="button buttonSmall headerYoutube" href={site.youtube} rel="noreferrer" target="_blank">YouTube ↗</a>

    <details ref={menu} className="mobileMenu" onKeyDown={e=>{if(e.key==="Escape")e.currentTarget.open=false}}>
      <summary>Menu</summary>
      <div className="mobileMenuPanel">
        <nav aria-label="Mobile navigation">
          {nav.map(([label,href])=><Link aria-current={path===href?'page':undefined} href={href} key={href}>{label}</Link>)}
        </nav>
        <a className="mobileYoutube" href={site.youtube} rel="noreferrer" target="_blank">YouTube ↗</a>
      </div>
    </details>
  </div>
</header>}
