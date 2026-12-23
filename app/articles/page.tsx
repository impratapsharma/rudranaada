import {Heading,Picks} from '@/components/Edition';
import {Archive} from '@/components/Explore';
import {publishedArticles} from '@/lib/publications';
export const dynamic = 'force-dynamic';
import type {Metadata} from 'next';
import Link from 'next/link';

import {Breadcrumbs} from '@/components/Breadcrumbs';

export const metadata:Metadata={title:'Stories & Reflections',description:'Read RudraNāda essays on Indian epics, deities, gurus, devotional traditions, sacred sound and philosophy.',alternates:{canonical:'/articles'}};

export default function Page(){
  const items=publishedArticles();
  return <><Heading name="Stories" path="/articles" title="Stories from the epics and Puranas"/>
    <div className="shell edition"><Picks items={items}/><section><h2>All stories</h2><Archive items={items.map(a=>({slug:a.slug,title:a.title,minutes:a.readingMinutes,category:a.category,image:a.featuredImage?.src,tags:a.tags}))}/></section></div></>
}
