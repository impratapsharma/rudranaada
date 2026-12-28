import {scriptMeta,toIndicScript,type IndicScript} from '@/lib/indic-script';
import {toIast} from '@/lib/sanskrit-iast';
export type ReaderScript='english'|IndicScript;

export const languages:ReaderScript[]=['english','telugu','hindi','kannada'];

export const readerMeta:Record<ReaderScript,{label:string;nativeLabel:string;htmlLang:string}>={
  english:{label:'English (Roman)',nativeLabel:'English',htmlLang:'sa-Latn'},
  hindi:{label:scriptMeta.hindi.label,nativeLabel:scriptMeta.hindi.nativeLabel,htmlLang:scriptMeta.hindi.htmlLang},
  telugu:{label:scriptMeta.telugu.label,nativeLabel:scriptMeta.telugu.nativeLabel,htmlLang:scriptMeta.telugu.htmlLang},
  kannada:{label:scriptMeta.kannada.label,nativeLabel:scriptMeta.kannada.nativeLabel,htmlLang:scriptMeta.kannada.htmlLang}
};

const digitSets:Record<ReaderScript,string>={
  english:'0123456789',
  hindi:'०१२३४५६७८९',
  telugu:'౦౧౨౩౪౫౬౭౮౯',
  kannada:'೦೧೨೩೪೫೬೭೮೯'
};

export function localNumber(number:number,script:ReaderScript){
  return String(number).replace(/\d/g,d=>digitSets[script][Number(d)]!);
}

export function renderText(text:string,script:ReaderScript){
  if(script==='english'){
    // Retain the long vowel marks used in the recitation edition.
    return toIast(text).replace(/e/g,'ē').replace(/o/g,'ō').replace(/ṃ/g,'ṁ').replace(/ṛ/g,'r̥');
  }
  if(script==='hindi')return text;
  // Use the regional anusvara spellings only in this reader. Keep clusters
  // like the one in Śārṅga intact, where a virama already precedes ṅ.
  const localText=text.replace(/मङ्गल/g,'मङ्गळ').replace(/नलिन/g,'नळिन')
    .replace(/ङ्(?=[क-घ])|ञ्(?=[च-झ])|ण्(?=[ट-ढ])|न्(?=[त-ध])|म्(?=[प-भष])/g,
      (match,offset:number)=>text[offset-1]==='्'?match:'ं')
    .replace(/स्तोत्रम् (?=स्तुति|नाम)/g,'स्तोत्रं ');
  return toIndicScript(localText,script);
}


// Tulsidas wrote the Chalisa in Awadhi. Preserve written vowels and the
// original orthography; do not apply the regional Sanskrit reading rules.
export function renderHymnText(text:string,script:ReaderScript,language:'Sanskrit'|'Awadhi'='Sanskrit'){
  if(language==='Sanskrit')return renderText(text,script);
  if(script==='hindi')return text;
  const normalized=text.normalize('NFD').replace(/[\u093c]/g,'').normalize('NFC');
  return script==='english'?toIast(normalized):toIndicScript(normalized,script);
}

export function hymnHtmlLang(script:ReaderScript,language:'Sanskrit'|'Awadhi'='Sanskrit'){
  return language==='Awadhi'?readerMeta[script].htmlLang.replace(/^sa-/,'awa-'):readerMeta[script].htmlLang;
}
