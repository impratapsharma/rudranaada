import type {Metadata} from 'next';
import {VishnuSahasranamaReader} from '@/components/VishnuSahasranamaReader';

export const metadata:Metadata={
  title:'Vishnu Sahasranama in English | Full Stotram',
  description:'Read the complete Sri Vishnu Sahasranama in Roman transliteration, including the opening prayers, viniyoga, dhyāna, all 108 verses and phalaśruti.',
  alternates:{
    canonical:'/stotrams/vishnu-sahasranama',
    languages:{
      'sa-Latn':'/stotrams/vishnu-sahasranama',
      'sa-Deva':'/stotrams/vishnu-sahasranama/hindi',
      'sa-Telu':'/stotrams/vishnu-sahasranama/telugu',
      'sa-Knda':'/stotrams/vishnu-sahasranama/kannada'
    },
    types:{'text/markdown':'/markdown/stotrams/vishnu-sahasranama'}
  },
  robots:{index:true,follow:true}
};

export default function Page(){
  return <VishnuSahasranamaReader script="english"/>;
}
