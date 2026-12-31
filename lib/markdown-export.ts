import {getArticle} from '@/lib/content';
import {hymns,hymnUrl} from '@/lib/hymns';
import {renderHymnText} from '@/lib/recitation';
import {getFestivalGuide} from '@/lib/festival-guides';
import {verseByScene} from '@/lib/ramayana-passages';
import {getKanda,kandaGuides,ramayanaOverview,ramayanaSources} from '@/lib/ramayana';
import {getMusic,fullSongs} from '@/lib/music';
import {getRichMusic} from '@/lib/rich-music';
import {resolveSourceHref,mahabharataHubSources} from '@/lib/source-links';
import {toIast} from '@/lib/sanskrit-iast';
import {vishnuSahasranamaSections,vishnuRecitationSource} from '@/lib/vishnu-sahasranama';
import {site} from '@/lib/site';
import {parvaDirectoryPath,parvaBooks,parvaGuides,getParva,parvaSources,parvaFurtherReading,characterParvaHref} from '@/lib/mahabharata-parvas';
import {characters,characterGroups,characterPath,characterSources,characterEditionNotes,parvaName} from '@/lib/mahabharata-characters';

const articleSlugs=new Set([
  'krishna-rasa-lila-meaning-sharad-purnima',
  'adi-shankaracharya-life-sannyasa-peethams',
  'why-krishna-showed-arjuna-vishvarupa-bhagavad-gita',
  'why-hanuman-forgot-his-powers-jambavan-ramayana',
  'karna-mahabharata-story-text-popular-retellings'
]);
const festivalSlugs=new Set(['navratri','diwali']);
const musicSlugs=new Set(['uth-parth','surya-putra-karna','kalabhairava-ashtakam']);

function sourceLine(source:{label:string;note?:string;href?:string}){
  const href=resolveSourceHref(source);
  return '- '+(href?'['+source.label+']('+href+')':source.label)+(source.note?' — '+source.note:'');
}

function articleMarkdown(slug:string,kind:'article'|'festival'){
  const a=kind==='article'?getArticle(slug):getFestivalGuide(slug);
  if(!a)return null;
  const canonical=site.url+(kind==='article'?'/articles/':'/festivals/')+a.slug;
  const lines=[
    '# '+a.title,
    '',
    '> '+a.dek,
    '',
    'Canonical: '+canonical,
    '',
  ];
  for(const section of a.body){
    if(section.heading==='In brief'||section.heading==='Research references')continue;
    if(section.heading)lines.push('## '+section.heading,'');
    lines.push(...section.paragraphs.flatMap(p=>[p,'']));
    if(section.table){
      const cell=(value:string)=>value.replace(/\|/g,'\\|').replace(/\n/g,' ');
      lines.push(section.table.caption,'','| '+section.table.headers.map(cell).join(' | ')+' |','| '+section.table.headers.map(()=>'---').join(' | ')+' |',...section.table.rows.map(row=>'| '+row.map(cell).join(' | ')+' |'),'');
    }
    if(section.items?.length)lines.push(...section.items.map(item=>'- '+item),'');
  }
  if(a.relatedLinks?.length)lines.push('## Continue reading','',...a.relatedLinks.map(link=>'- ['+link.label+']('+site.url+link.href+')'),'');
  if(a.sources?.length)lines.push('## Edition notes and sources','',...a.sources.map(sourceLine),'');
  return lines.join('\n');
}

function ramayanaMarkdown(kanda?:string){
  if(kanda){
    const guide=getKanda(kanda);
    if(!guide)return null;
    const sourceKeys=guide.number===7?[guide.sourceKey,'scholarship','uttaraVerse']:guide.number===1?[guide.sourceKey,'gitaPress']:[guide.sourceKey];
    const lines=[
      '# '+guide.title,'','> '+guide.dek,'',
      'Canonical: '+site.url+'/ramayana/'+guide.slug,'',
    ];
    for(const section of guide.sections){
      lines.push('## '+section.heading,'',...section.paragraphs.flatMap(p=>[p,'']));
      const stanza=verseByScene[section.id]
      if(stanza)lines.push(...stanza,'')
    }
    lines.push('## Chapter-range guide','');
    for(const row of guide.readingMap)lines.push('- **'+(row.from===row.to?row.from:row.from+'–'+row.to)+': '+row.title+'** — '+row.summary);
    lines.push('','## All seven Kandas','');
    for(const item of kandaGuides)lines.push('- ['+item.name+']('+site.url+'/ramayana/'+item.slug+')');
    lines.push('','## Edition notes and sources','',guide.editionNote,'');
    for(const section of guide.sections)if(section.reference)lines.push('- '+section.heading+' · '+section.reference);
    lines.push('');
    for(const key of sourceKeys){
      const source=ramayanaSources[key];
      lines.push('- ['+source.label+']('+source.href+') — '+source.note);
    }
    return lines.join('\n');
  }

  const guide=ramayanaOverview;
  const lines=[
    '# '+guide.title,'','> '+guide.dek,'',
    'Canonical: '+site.url+'/ramayana','',
    '## The seven Kandas',''
  ];
  for(const item of kandaGuides)lines.push('- ['+item.name+']('+site.url+'/ramayana/'+item.slug+') — '+item.title);
  lines.push('');
  for(const section of guide.sections)lines.push('## '+section.heading,'',...section.paragraphs.flatMap(p=>[p,'']));
  lines.push('## Edition notes and sources','');
  for(const source of Object.values(ramayanaSources))lines.push('- ['+source.label+']('+source.href+') — '+source.note);
  return lines.join('\n');
}

function mahabharataMarkdown(){
  const releases=fullSongs.filter(song=>song.themes.includes('Mahabharata'));
  const lines=[
    '# Mahabharata','','Canonical: '+site.url+'/mahabharata','',
    'Arjuna recognises his teacher Drona and his grandfather Bhishma in the army facing him. His conversation with Krishna forms the Bhagavad Gita, part of the Bhishma Parva.','',
    '[Read the 18 chapters of the Gita]('+site.url+'/bhagavad-gita)','',
    '## The Kuru family','',
    'Shantanu and Ganga’s son Bhishma gives up his claim to the throne. Shantanu and Satyavati’s son Vichitravirya becomes king after his brother Chitrangada. At Satyavati’s request, Vyasa fathers Dhritarashtra, Pandu and Vidura through niyoga. The five Pandavas marry Draupadi; Arjuna and Subhadra’s son Abhimanyu marries Uttara, and their son Parikshit succeeds Yudhishthira.','',
    '[Explore the Mahabharata characters]('+site.url+characterPath+')','',
    '## The 18 Parvas','',
    ...parvaBooks.map(b=>'- '+(getParva(b.slug)?'['+b.name+']('+site.url+parvaDirectoryPath+'/'+b.slug+')':b.name)+' — '+b.summary),'',
    '[Explore the Mahabharata library]('+site.url+parvaDirectoryPath+')','',
    '## Characters in song','',
    ...releases.map(song=>'- ['+song.title+']('+site.url+'/music/'+song.slug+')'),'',
    '## Edition notes and sources','',
    'The Mahabharata is traditionally attributed to Bhagavan Veda Vyasa. Regional and manuscript traditions preserve different readings; the Bhandarkar Critical Edition compares that manuscript evidence.','',
    ...mahabharataHubSources.map(sourceLine),'',
    '[RudraNāda’s editorial approach]('+site.url+'/about#editorial-method)'
  ];
  return lines.join('\n');
}

function characterMarkdown(){
  const lines=['# Mahabharata Characters','','Canonical: '+site.url+characterPath,'','Meet the kings, queens, rishis, warriors and families of the Mahabharata, from the ancestors of the Kuru dynasty to the generations that survive Kurukshetra.',''];
  for(const [key,label] of Object.entries(characterGroups)){
    lines.push('## '+label,'');
    for(const c of characters.filter(c=>c.group===key)){
      lines.push('### '+c.name+' ('+c.sanskrit+')','',c.role,'','Also known as: '+c.aliases,'',...(c.family?['Family: '+c.family,'']:[]),c.story,'',...(c.legacy?[c.legacy,'']:[]),'Reading references:','',...c.refs.map(([book,episode,anchor])=>'- ['+parvaName(book)+']('+site.url+(c.kind==='catalogue'?parvaDirectoryPath+'/adi-parva#births':characterParvaHref(book,c.slug,episode,anchor)??parvaDirectoryPath+'#'+parvaBooks[book-1].slug)+') — '+episode),'');
    }
  }
  lines.push('## Edition notes and sources','',...characterEditionNotes.flatMap(n=>[n,'']),...characterSources.map(sourceLine),'','[RudraNāda’s editorial approach]('+site.url+'/about#editorial-method)');return lines.join('\n');
}

function parvaMarkdown(slug?:string){
  if(!slug)return ['# The 18 Parvas of the Mahabharata','','Canonical: '+site.url+parvaDirectoryPath,'',...parvaBooks.map(b=>'- '+(getParva(b.slug)?'['+b.name+']('+site.url+parvaDirectoryPath+'/'+b.slug+')':b.name)+' — '+b.summary)].join('\n');
  const g=getParva(slug);if(!g)return null;
  const lines=['# '+g.title,'','Canonical: '+site.url+parvaDirectoryPath+'/'+g.slug,'',g.dek,''];
  if(g.verse)lines.push(g.verse.text,'',g.verse.meaning,'',g.verse.ref,'');
  for(const s of g.sections){lines.push('## '+s.heading,'','Traditional division: '+s.division,'',...s.paragraphs.flatMap(p=>[p,'']),'');if(s.verse)lines.push(s.verse.text,'',s.verse.meaning,'',s.verse.ref,'');if(s.characters?.length)lines.push('Related characters: '+s.characters.map(slug=>'['+(characters.find(c=>c.slug===slug)?.name??slug)+']('+site.url+characterPath+'#'+slug+')').join(', '),'');}
  lines.push('## Places and kingdoms','',...g.places.map(p=>'- '+p.name+': '+p.description),'');
  lines.push('[All 18 Parvas]('+site.url+parvaDirectoryPath+')','','## Edition notes and sources','',...g.notes.map(n=>'- '+n),'',...parvaSources(g).map(sourceLine),'','### Further reading','',...parvaFurtherReading(g).map(sourceLine),'','### Passage references','',...g.sections.map(s=>'- '+s.heading+': '+s.reference),'','[RudraNāda’s editorial approach]('+site.url+'/about#editorial-method)');return lines.join('\n');
}

function musicMarkdown(slug:string){
  const m=getMusic(slug);
  if(!m)return null;
  const rich=getRichMusic(slug);
  const lines=['# '+(rich?.displayTitle??m.title),'','> '+(rich?.dek??m.summary),'','Canonical: '+site.url+'/music/'+m.slug,'','YouTube: '+m.youtubeUrl,''];
  if(!rich){
    if(m.description)lines.push('## About the song','',m.description,'');
    return lines.join('\n');
  }
  lines.push('## '+rich.contextHeading,'',...rich.context.flatMap(p=>[p,'']));
  lines.push('## Lyrics','');
  for(const section of rich.lyrics){
    lines.push('### '+section.label,'',...section.lines,'');
    if(section.transliteration?.length)lines.push(...section.transliteration,'');
  }
  lines.push('## '+rich.meaningsHeading,'');
  for(const item of rich.meanings)lines.push('### '+item.heading,'',item.text,'');
  lines.push('## Edition notes and sources','');
  for(const ref of rich.references){
    const href=ref.url??resolveSourceHref(ref.source??ref.verse);
    lines.push('- **'+ref.verse+' · '+ref.title+'** — '+ref.note+(href?' ['+(ref.source??'Source')+']('+href+')':''));
  }
  return lines.join('\n');
}

function vishnuMarkdown(){
  const lines=[
    '# Śrī Viṣṇu Sahasranāma Stotram','',
    '> Sanskrit in IAST transliteration.','',
    'Canonical: '+site.url+'/stotrams/vishnu-sahasranama',''
  ];
  for(const section of vishnuSahasranamaSections){
    lines.push('## '+section.englishTitle,'');
    for(const block of section.blocks){
      if(block.additional)lines.push('*Additional prayer*','');
      if(block.type==='speaker')lines.push('### '+toIast(block.text),'');
      else if(block.type==='line')lines.push(toIast(block.text),'');
      else {
        if(block.number)lines.push('**'+block.number+'.**');
        lines.push(...block.lines.map((line,i)=>toIast(line)+(i===block.lines.length-1?' ||':i%2===1?' |  ':'  ')),'');
      }
    }
  }
  lines.push('## Sources','',
    '- [Stotra Nidhi, Sri Vishnu Sahasranama Stotram]('+vishnuRecitationSource+')'
  );
  return lines.join('\n');
}

function hymnMarkdown(slug:string){
  const h=hymns.find(h=>h.slug===slug);
  if(!h)return null;
  const render=(text:string)=>renderHymnText(text,'english',h.language);
  const lines=['# '+h.title,'',h.introduction,'',
    'Canonical: '+site.url+hymnUrl(h.slug),'',
    'Original language: '+(h.language??'Sanskrit')+'; Roman transliteration.',''];
  for(const b of h.opening??[])lines.push('## '+b.title,'',render(b.text),'');
  h.text.split('\n\n').forEach((v,i)=>{
    const n=h.first+i;
    const section=h.sections?.find(s=>s.verse===n);
    if(section)lines.push('## '+section.title,'');
    if(i===h.core)lines.push('## '+(h.closingLabel??'Phalaśruti'),'');
    lines.push('**'+n+'.**',render(v),'');
  });
  for(const b of h.closing??[])lines.push('## '+b.title,'',render(b.text),'');
  if(h.guide){lines.push('## Meaning and context','');
    for(const g of h.guide)lines.push('### '+g.heading,'',g.text,'');
  }
  lines.push('## Edition notes and sources','',h.note,'','- ['+h.source+']('+h.url+')');
  for(const src of h.extraSources??[])lines.push('- ['+src.label+']('+src.href+')');
  return lines.join('\n');
}

export function getMarkdownExport(segments:string[]){
  if(segments[0]==='articles'&&segments[1]&&articleSlugs.has(segments[1]))return articleMarkdown(segments[1],'article');
  if(segments[0]==='festivals'&&segments[1]&&festivalSlugs.has(segments[1]))return articleMarkdown(segments[1],'festival');
  if(segments[0]==='music'&&segments[1]&&musicSlugs.has(segments[1]))return musicMarkdown(segments[1]);
  if(segments[0]==='ramayana')return ramayanaMarkdown(segments[1]);
  if(segments[0]==='mahabharata'&&segments[1]==='parvas')return parvaMarkdown(segments[2]);
  if(segments.join('/')==='mahabharata/characters')return characterMarkdown();
  if(segments.length===1&&segments[0]==='mahabharata')return mahabharataMarkdown();
  if(segments.join('/')==='stotrams/vishnu-sahasranama')return vishnuMarkdown();
  if(segments.length===2&&segments[0]==='stotrams')return hymnMarkdown(segments[1]!);
  return null;
}


export const cornerstoneMarkdownPaths=[
  ['articles','krishna-rasa-lila-meaning-sharad-purnima'],
  ['articles','adi-shankaracharya-life-sannyasa-peethams'],
  ['ramayana'],
  ...kandaGuides.map(guide=>['ramayana',guide.slug]),
  ['mahabharata'],
  ['mahabharata','characters'],
  ['mahabharata','parvas'],
  ...parvaGuides.map(g=>['mahabharata','parvas',g.slug]),
  ['articles','why-krishna-showed-arjuna-vishvarupa-bhagavad-gita'],
  ['articles','why-hanuman-forgot-his-powers-jambavan-ramayana'],
  ['articles','karna-mahabharata-story-text-popular-retellings'],
  ['festivals','navratri'],
  ['festivals','diwali'],
  ['music','uth-parth'],
  ['music','surya-putra-karna'],
  ['music','kalabhairava-ashtakam'],
  ['stotrams','vishnu-sahasranama'],
  ...hymns.filter(h=>h.guide).map(h=>['stotrams',h.slug])
];

export function getFullMarkdownExport(){
  return cornerstoneMarkdownPaths
    .map(path=>getMarkdownExport(path))
    .filter((value):value is string=>Boolean(value))
    .join('\n\n---\n\n');
}
