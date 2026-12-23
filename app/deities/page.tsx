import {Gallery,Heading} from '@/components/Edition';
import type {Metadata} from 'next';
import Link from 'next/link';
import {deityHubs} from '@/lib/content';
import {Breadcrumbs} from '@/components/Breadcrumbs';

export const metadata:Metadata={title:'Deities',description:'Explore Krishna, Shiva, Devi, Hanuman, Narasimha and Parashurama through RudraNāda stories, music and devotional context.',alternates:{canonical:'/deities'}};

export default function Page(){return <>
  <Heading name="Deities" path="/deities" title="Hindu gods and goddesses"/>
  <section className="shell edition"><Gallery expanded/></section>
</>}
