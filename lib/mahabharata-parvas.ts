import {guide as udyogaParva} from './mahabharata-parvas-udyoga';
import {guide as bhishmaParva} from './mahabharata-parvas-bhishma';
import {guide as dronaParva} from './mahabharata-parvas-drona';
import {guide as karnaParva} from './mahabharata-parvas-karna';
import {guide as shalyaParva} from './mahabharata-parvas-shalya';
import {guide as sauptikaParva} from './mahabharata-parvas-sauptika';
import {guide as striParva} from './mahabharata-parvas-stri';
import {guide as shantiParva} from './mahabharata-parvas-shanti';
import {guide as anushasanaParva} from './mahabharata-parvas-anushasana';
import {guide as ashvamedhikaParva} from './mahabharata-parvas-ashvamedhika';
import {guide as ashramavasikaParva} from './mahabharata-parvas-ashramavasika';
import {guide as mausalaParva} from './mahabharata-parvas-mausala';
import {guide as mahaprasthanikaParva} from './mahabharata-parvas-mahaprasthanika';
import {guide as svargarohanaParva} from './mahabharata-parvas-svargarohana';
import {adiParva} from './mahabharata-parvas-adi';
import {sabhaParva} from './mahabharata-parvas-sabha';
import {vanaParva} from './mahabharata-parvas-vana';
import {virataParva} from './mahabharata-parvas-virata';

export const parvaDirectoryPath='/mahabharata/parvas';
export const parvasUpdatedAt='2026-12-28';
export type ParvaSection={id:string;heading:string;division:string;reference:string;paragraphs:string[];characters?:string[];verse?:{text:string;meaning:string;ref:string}};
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
export const parvaGuides:ParvaGuide[]=[adiParva,sabhaParva,vanaParva,virataParva,udyogaParva,bhishmaParva,dronaParva,karnaParva,shalyaParva,sauptikaParva,striParva,shantiParva,anushasanaParva,ashvamedhikaParva,ashramavasikaParva,mausalaParva,mahaprasthanikaParva,svargarohanaParva];
export const parvaDate=(g:ParvaGuide)=>g.book<=4?'2026-12-27':parvasUpdatedAt;
export const getParva=(slug:string)=>parvaGuides.find(g=>g.slug===slug);
export const getParvaByBook=(book:number)=>parvaGuides.find(g=>g.book===book);
export const parvaHref=(book:number,section?:string)=>{const guide=getParvaByBook(book);return guide?parvaDirectoryPath+'/'+guide.slug+(section?'#'+section:''):undefined;};
export function characterParvaHref(book:number,slug:string,episode:string,anchor?:string){
 const guide=getParvaByBook(book);if(!guide)return undefined;
 if(anchor&&guide.sections.some(s=>s.id===anchor&&s.characters?.includes(slug)))return parvaHref(book,anchor);
 const candidates=guide.sections.filter(s=>s.characters?.includes(slug));
 const words=episode.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3);
 const score=(s:ParvaSection)=>words.filter(w=>(s.heading+' '+s.division+' '+s.paragraphs.join(' ')).toLowerCase().includes(w)).length;
 const section=candidates.sort((a,b)=>score(b)-score(a))[0];
 return parvaHref(book,section?.id);
}
export const readingTime=(g:ParvaGuide)=>Math.max(1,Math.ceil(g.sections.flatMap(s=>s.paragraphs).join(' ').trim().split(/\s+/).length/220));
const gitaVolume=(g:ParvaGuide)=>g.book<=6?3:g.book<=11?4:g.book===12?5:6;
const gitaPressProducts:Record<number,string>={
 3:'https://gitapress.org/product/mahabharat-volume-3-udyoga-parva-and-bhishma-parva-illustrated-hindi-translation-or-language-hindi-or-code-34',
 4:'https://gitapress.org/product/mahabharat-volume-4-sampurna-mahakavya-with-simple-hindi-translation-and-illustrations-or-language-hindi-or-code-35',
 5:'https://gitapress.org/product/mahabharat-volume-5-shanti-parva-with-illustrations-and-simple-hindi-translation-or-language-hindi-or-code-36',
 6:'https://gitapress.org/product/mahabharat-volume-6-anushasan-ashwamedhika-ashramavasika-mausal-mahaprasthanika-and-svargarohan-parva-with-illustrations-and-simple-hindi-translation-or-language-hindi-or-code-37'
};
const ganguliDocs=['','','','','','374930','375137','492981','825735','825835','825906','825925','825955','826325','826494','826589','826633','826643','826648'];
export const parvaFurtherReading=(g:ParvaGuide)=>g.book>=5?[
 {label:'Gita Press, Gorakhpur · Mahabharat, Volume '+gitaVolume(g),href:gitaPressProducts[gitaVolume(g)],note:'Sanskrit text and Hindi translation (book code '+(31+gitaVolume(g))+'). The corresponding volume’s contents were consulted; the entire Sanskrit–Hindi text has not been collated verse by verse.'}
]:(g.book===3||g.book===4)?[
 {label:"Gita Press, Gorakhpur · Mahabharat, Volume 2",href:"https://gitapress.org/product/mahabharat-volume-2-van-parva-and-virat-parva-illustrated-hindi-translation-or-language-hindi-or-code-33",note:g.book===4?"Sanskrit text and Hindi translation of Vana and Virata Parva (book code 33). Selected chapters of a digitized copy were consulted.":"Sanskrit text and Hindi translation of Vana and Virata Parva (book code 33). The chapter contents of a digitized reprint were consulted."},
]:[
 {label:'Gita Press, Gorakhpur · Mahabharat, Volume 1',href:'https://gitapress.org/product/mahabharat-volume-1-adi-parva-and-sabha-parva-illustrated-hindi-translation-or-language-hindi-or-code-32',note:'Traditional Hindi edition containing Adi and Sabha Parva. Listed as further reading; the full volume has not been cross-checked.'},
];
export const parvaSources=(g:ParvaGuide)=>g.book>=5?[
 {label:'Kisari Mohan Ganguli (1883–1896) · '+parvaBooks[g.book-1].name,href:'https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc'+ganguliDocs[g.book]+'.html',note:'Traditional English translation, episode index and selected passages.'},
 {label:'Gita Press · Mahabharata, Volume '+gitaVolume(g)+' (digitized contents)',href:'https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-'+gitaVolume(g),note:'Sanskrit–Hindi edition; chapter sequence and contents used to orient the narrative.'},
 ...(g.book===6?[{label:'Sringeri Sharada Peetham · Gita Jayanti Celebrations',href:'https://www.sringeri.net/events/gita-jayanti-celebrations-2017',note:'Sri Sannidhanam’s discourse on Self-knowledge, svadharma and disciplined action in the Bhagavad Gita.'}]:[]),
 ...(g.book===12?[
 {label:'Sanskrit Mahabharata · 12.70.6',href:'https://www.wisdomlib.org/hinduism/book/mahabharata-sanskrit/d/doc1019084.html',note:'Verse on the king as the cause of the age; the corresponding chapter division differs in the Gita Press edition.'},
 {label:'Sanskrit Mahabharata · 12.261.32',href:'https://www.wisdomlib.org/hinduism/book/mahabharata-sanskrit/d/doc1025878.html',note:'Verse on freedom from fear and one’s relation to all beings in the Kapila–Syumarasmi discussion.'}
 ]:[]),
 ...(g.book===13?[
 {label:'Sanskrit Mahabharata · 13.117.37',href:'https://www.wisdomlib.org/hinduism/book/mahabharata-sanskrit/d/doc1034970.html',note:'Verse praising ahimsa, with numbering from the Sanskrit edition.'},
 {label:'Sanskrit Mahabharata · 13.135.2',href:'https://www.wisdomlib.org/hinduism/book/mahabharata-sanskrit/d/doc1035685.html',note:'Yudhishthira’s opening question to Bhishma before the Vishnu Sahasranama.'},
 {label:'Sringeri Sharada Peetham · Anugraha Bhashanam at Lingannapeta, December 2012',href:'https://vijayayatra.sringeri.net/archiveyatra/lingannapeta-december-19-21-2012/',note:'Sri Bharati Tirtha on the movement from duties of a king to the universal practice of divine remembrance in Bhishma’s teaching.'},
 {label:'Sharada Granthalaya · Sri Vishnu Sahasranama Stotram',href:'https://books.sringeri.net/products/sri-vishnu-sahasranama-stotra',note:'The traditional hymn and its association with Sri Shankara Bhagavatpada’s commentary; edition information.'}]:[])
]:g.book===4?[
 {label:"Kisari Mohan Ganguli (1883–1896) · Virata Parva",href:"https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc374929.html",note:"Traditional English translation and numbered passage index."},
 {label:"Gita Press · Virata Parva, adhyaya 6",href:"https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-2?from=2136",note:"Digitized Sanskrit–Hindi text of Yudhishthira’s Durga stuti."},
 {label:"Gita Press · Virata Parva, adhyayas 31–32",href:"https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-2?from=2333",note:"Selected passage from the defence of Matsya against the Trigartas."},
 {label:"Gita Press · Virata Parva, adhyayas 40–41",href:"https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-2?from=2382",note:"Arjuna and Uttara at the Shami tree."},
 {label:"Gita Press · Vaivahika Parva, adhyaya 70 onwards",href:"https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-2?from=2549",note:"Opening of the wedding division and the revelation of Yudhishthira’s identity."},
 {label:"Gita Press · Virata Parva, adhyaya 72",href:"https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-2?from=2555",note:"Arjuna's acceptance of Uttaraa as his daughter-in-law and Abhimanyu’s wedding."},
 {label:"Sringeri Sharada Peetham · Sharada Sharan Navaratri Celebrations",href:"https://www.sringeri.net/events/sharada-sharan-navaratri-celebrations-2016",note:"The Shami puja at Kalikamba temple during Vijayotsava and the distribution of Shami leaves."},
 {label:"ISKCON Bangalore · Vijayadashami traditions",href:"https://www.iskconbangalore.org/blog/six-reasons-to-celebrate-vijaya-dashami/",note:"The festival tradition connecting the Shami tree with Arjuna’s retrieval of the weapons."},
]:g.book===3?[
 {label:"Kisari Mohan Ganguli (1883–1896) · Vana Parva",href:"https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc374928.html",note:"English translation and numbered passage index. The Arabic numbers in the reference list correspond to the numbered English sections, including the nonstandard Roman numerals after Section 289."},
 {label:"Gita Press · Mahabharata Volume 2, digitized copy and chapter contents",href:"https://sarvakosh.com/granth/mahabharat-by-gita-press-vol-2",note:"The Sanskrit–Hindi edition’s table of contents was consulted for sequence and selected chapter ranges."},
 {label:"Sringeri Sharada Peetham · Anugraha Bhashanam at Theni",href:"https://vijayayatra.sringeri.net/archiveyatra/theni-april-15-17-2017/",note:"Sri Mahasannidhanam’s teaching on Yudhishthira’s answer to the Yaksha about mortality."},
]:[
 {label:'Kisari Mohan Ganguli (1883–1896) · '+parvaBooks[g.book-1].name,href:'https://en.wikisource.org/wiki/The_Mahabharata/Book_'+g.book+':_'+parvaBooks[g.book-1].name.replace(' ','_'),note:'English translation (1883–1896). The passage references use its section numbers.'},
 {label:'Sanskrit Documents · Mahabharata',href:'https://sanskritdocuments.org/mirrors/mahabharata/index.html',note:'Sanskrit Critical Edition and Kumbhakonam Southern recension, consulted for selected textual comparisons.'},

 ...(g.book===1?[{label:'Sringeri Sharada Peetham · Vyasa Puja and the Vyasa Panchakam',href:'https://www.sringeri.net/events/ubhaya-jagadgurus-commence-chaturmasya-vrata-sringeri',note:'For the tradition of reverence to Bhagavan Veda Vyasa and his disciples, including Vaishampayana.'},{label:'Sanskrit opening invocation · Adi Parva 1.1.0',href:'https://www.wisdomlib.org/hinduism/book/mahabharata-sanskrit/d/doc965160.html',note:'The traditional Sanskrit opening invocation.'}]:[{label:'GRETIL · Sanskrit Critical Edition, Sabha Parva 2.5',href:'https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/2_epic/mbh/sas/b02/b02c005.htm',note:'Narada’s questions to Yudhishthira, including verse 2.5.7.'}]),
];
