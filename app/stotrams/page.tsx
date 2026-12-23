import {Heading,ScriptLinks,temple} from '@/components/Edition';
import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';

export const metadata:Metadata={
  title:'Stotrams in English, Telugu, Hindi & Kannada',
  description:'A carefully sourced RudraNāda library of Sanskrit stotras for recitation in English/IAST, Telugu, Devanagari/Hindi and Kannada.',
  alternates:{canonical:'/stotrams'},
  robots:{index:true,follow:true}
};

export default function Page(){return <>
  <Heading name="Stotrams" path="/stotrams" title="Sanskrit stotrams"/>
  <div className="shell edition"><div className="illustrated">
    <img src={temple} alt="A temple courtyard seen through a carved stone doorway"/>
    <div><h2><Link href="/stotrams/vishnu-sahasranama">Sri Vishnu Sahasranama</Link></h2><p>Choose a script to read the thousand names of Sri Vishnu. The text includes the opening prayers, nyāsa, dhyāna, all 108 verses and the phalaśruti.</p>
      <ScriptLinks/><Link className="ink" href="/articles/vishnu-sahasranama-origin-bhishma-yudhishthira">Why did Bhishma recite the thousand names? →</Link></div>
    </div><section><h2>About the text</h2><p>The Sanskrit is the same in all four scripts. You can find the edition and notes on variant readings at the end of the stotram.</p></section>
  </div></>}
