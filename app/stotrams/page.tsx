import type {Metadata} from 'next';
import {Heading,ScriptLinks,temple} from '@/components/Edition';
import Link from 'next/link';

export const metadata:Metadata={
  title:'Stotrams in English, Telugu, Hindi & Kannada',
  description:'Read Sanskrit stotras for recitation in Roman letters, Telugu, Devanagari/Hindi and Kannada.',
  alternates:{canonical:'/stotrams'},
  robots:{index:true,follow:true}
};

export default function Page(){return <>
  <Heading name="Stotrams" path="/stotrams" title="Sanskrit stotrams"/>
  <div className="shell edition"><div className="illustrated">
    <img src={temple} alt="A temple courtyard seen through a carved stone doorway"/>
    <div><h2><Link href="/stotrams/vishnu-sahasranama">Sri Vishnu Sahasranama</Link></h2><p>Bhishma recites the thousand names of Sri Vishnu in answer to Yudhishthira. The recitation opens with prayers, viniyoga and dhyāna, followed by the 108 verses and the phalaśruti.</p>
      <ScriptLinks/><Link className="ink" href="/articles/vishnu-sahasranama-origin-bhishma-yudhishthira">Why did Bhishma recite the thousand names? →</Link></div>
    </div>
  </div></>}
