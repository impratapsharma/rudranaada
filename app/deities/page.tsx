import type {Metadata} from 'next';
import {Gallery,Heading} from '@/components/Edition';

export const metadata:Metadata={title:'Deities',description:'Explore Krishna, Shiva, Devi, Hanuman, Narasimha and Parashurama through RudraNāda stories, music and devotional context.',alternates:{canonical:'/deities'}};

export default function Page(){return <>
  <Heading name="Deities" path="/deities" title="Hindu gods and goddesses"/>
  <section className="shell edition"><Gallery expanded/></section>
</>}
