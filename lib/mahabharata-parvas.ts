import {adiParva} from './mahabharata-parvas-adi';
import {sabhaParva} from './mahabharata-parvas-sabha';

export const parvaDirectoryPath='/mahabharata/parvas';
export const parvasUpdatedAt='2026-12-27';
export type ParvaSection={id:string;heading:string;division:string;reference:string;paragraphs:string[];characters?:string[]};
export type ParvaGuide={book:number;slug:string;title:string;description:string;dek:string;summary:string;sections:ParvaSection[];questions:{question:string;answer:string}[];notes:string[];places:{name:string;description:string}[];verse?:{text:string;meaning:string;ref:string};image?:{src:string;alt:string;caption:string}};
export const parvaBooks=[
 ['Adi','आदिपर्व','The beginnings of the Bharata dynasty, the serpent sacrifice, the Pandavas’ childhood and the founding of Indraprastha.'],
 ['Sabha','सभापर्व','Maya Sabha, the Rajasuya yajna, the dice games and the exile.'],
 ['Vana','वनपर्व','The twelve years in the forest, sacred journeys and stories told to the Pandavas.'],
 ['Virata','विराटपर्व','The year spent incognito in the Matsya kingdom.'],
 ['Udyoga','उद्योगपर्व','Peace negotiations, Vidura Niti and preparations for war.'],
 ['Bhishma','भीष्मपर्व','The Bhagavad Gita and Bhishma’s command at Kurukshetra.'],
 ['Drona','द्रोणपर्व','Drona’s command, Abhimanyu, Jayadratha and Ghatotkacha.'],
 ['Karna','कर्णपर्व','Karna’s command and his final conflict with Arjuna.'],
 ['Shalya','शल्यपर्व','Shalya’s command, Balarama’s pilgrimage and Duryodhana’s defeat.'],
 ['Sauptika','सौप्तिकपर्व','Ashwatthama’s vengeance and the threat to the surviving Kuru lineage.'],
 ['Stri','स्त्रीपर्व','Gandhari, the bereaved families and the revelation of Karna’s birth.'],
 ['Shanti','शान्तिपर्व','Bhishma’s teachings on kingship, adversity and liberation.'],
 ['Anushasana','अनुशासनपर्व','Duties, generosity, Vishnu Sahasranama and Bhishma’s departure.'],
 ['Ashvamedhika','आश्वमेधिकपर्व','The Ashvamedha, Anugita, Parikshit and Arjuna’s journey.'],
 ['Ashramavasika','आश्रमवासिकपर्व','The elders’ retirement to the forest.'],
 ['Mausala','मौसलपर्व','The destruction of the Yadavas and Sri Krishna’s departure.'],
 ['Mahaprasthanika','महाप्रस्थानिकपर्व','The Pandavas and Draupadi undertake their final journey.'],
 ['Svargarohana','स्वर्गारोहणपर्व','Yudhishthira’s final trials and the conclusion.'],
].map(([name,sanskrit,summary],i)=>({book:i+1,name:name+' Parva',slug:name.toLowerCase()+'-parva',sanskrit,summary}));
export const parvaGuides:ParvaGuide[]=[adiParva,sabhaParva];
export const getParva=(slug:string)=>parvaGuides.find(g=>g.slug===slug);
export const getParvaByBook=(book:number)=>parvaGuides.find(g=>g.book===book);
export const parvaHref=(book:number,section?:string)=>{const guide=getParvaByBook(book);return guide?parvaDirectoryPath+'/'+guide.slug+(section?'#'+section:''):undefined;};
export function characterParvaHref(book:number,slug:string,episode:string){
 const guide=getParvaByBook(book);if(!guide)return undefined;
 const candidates=guide.sections.filter(s=>s.characters?.includes(slug));
 const words=episode.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3);
 const score=(s:ParvaSection)=>words.filter(w=>(s.heading+' '+s.division+' '+s.paragraphs.join(' ')).toLowerCase().includes(w)).length;
 const section=candidates.sort((a,b)=>score(b)-score(a))[0];
 return parvaHref(book,section?.id);
}
export const readingTime=(g:ParvaGuide)=>Math.max(1,Math.ceil(g.sections.flatMap(s=>s.paragraphs).join(' ').trim().split(/\s+/).length/220));
export const parvaSources=(g:ParvaGuide)=>[
 {label:'Kisari Mohan Ganguli (1883–1896) · '+parvaBooks[g.book-1].name,href:'https://en.wikisource.org/wiki/The_Mahabharata/Book_'+g.book+':_'+parvaBooks[g.book-1].name.replace(' ','_'),note:'Public-domain English translation; numbered sections and story order used as the reading map below, with selected passage checks. Section numbers differ from the Sanskrit critical text.'},
 {label:'Sanskrit Documents · Mahabharata',href:'https://sanskritdocuments.org/mirrors/mahabharata/index.html',note:'Sanskrit Critical Edition and Kumbhakonam Southern recension; used to identify textual witnesses and compare selected readings.'},
 {label:'Gita Press, Gorakhpur · Mahabharat, Volume 1',href:'https://gitapress.org/product/mahabharat-volume-1-adi-parva-and-sabha-parva-illustrated-hindi-translation-or-language-hindi-or-code-32',note:'Traditional Hindi edition covering both books. The publisher’s catalogue has been verified; full-volume cross-checking of the Hindi edition is pending access to the text.'},

 ...(g.book===1?[{label:'Sringeri Sharada Peetham · Vyasa Puja and the Vyasa Panchakam',href:'https://www.sringeri.net/events/ubhaya-jagadgurus-commence-chaturmasya-vrata-sringeri',note:'Traditional context for reverence to Bhagavan Veda Vyasa and his principal disciples, including Vaishampayana. Not a full edition of Adi Parva.'},{label:'Sanskrit opening invocation · Adi Parva 1.1.0',href:'https://www.wisdomlib.org/hinduism/book/mahabharata-sanskrit/d/doc965160.html',note:'The traditional opening invocation in Sanskrit; compare variant invocations across editions.'}]:[{label:'GRETIL · Sanskrit Critical Edition, Sabha Parva 2.5',href:'https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/2_epic/mbh/sas/b02/b02c005.htm',note:'Narada’s questions to Yudhishthira in the royal assembly; Sanskrit reference for the verse shown above.'}]),
];
