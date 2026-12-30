import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {site} from '@/lib/site';
import {parvaBooks,getParvaByBook,parvaHref,parvaDirectoryPath} from '@/lib/mahabharata-parvas';
import {EducatorPrint} from './print';
import './educators.css';

const path='/mahabharata/educators';
const title='Teaching the Mahabharata: Educator Resources & Lesson Plans';
const description='A free Mahabharata teaching companion for educators and reading groups: six lessons, the eighteen Parvas, a family reference, discussion questions, source notes and a student worksheet.';
const updated='2026-12-30';
export const metadata:Metadata={
 title,description,alternates:{canonical:path},robots:{index:true,follow:true},
 openGraph:{title,description,url:site.url+path,type:'website',images:[{url:'/images/articles/vaikuntha-ekadashi/krishna-arjuna.webp',alt:'Krishna and Arjuna at Kurukshetra'}]},
 twitter:{card:'summary_large_image',title,description}
};
type Lesson={title:string;theme:string;aim:string;readings:[number,string][];activity:string;questions:string[];check:string};
const lessons:Lesson[]=[
  {
    "title": "The epic, its storytellers and the Kuru family",
    "theme": "Narrative structure · kinship",
    "aim": "Recognise a frame narrative and trace the relationships that make a dispute over succession a family conflict.",
    "readings": [
      [
        1,
        "anukramanika"
      ],
      [
        1,
        "shantanu-bhishma"
      ],
      [
        1,
        "births"
      ]
    ],
    "activity": "In pairs, sketch the family from Shantanu to the Pandavas and Kauravas. Mark Bhishma’s vow and identify which relationships create obligations as well as rights. On a separate line, identify who is telling the story to whom.",
    "questions": [
      "Why does the epic begin with a gathering of listeners rather than with the battle at Kurukshetra?",
      "How does Bhishma’s vow solve an immediate problem while creating difficulties for the next generation?"
    ],
    "check": "A correctly labelled family sketch and one sentence distinguishing the narrative frame from the events it contains."
  },
  {
    "title": "Draupadi, the dice game and the forest",
    "theme": "Justice · language · moral inquiry",
    "aim": "Explain how the epic presents conflicting claims of duty, law and personal responsibility.",
    "readings": [
      [
        2,
        "draupadi-assembly"
      ],
      [
        3,
        "dharma-in-exile"
      ],
      [
        3,
        "yaksha"
      ]
    ],
    "activity": "Assign short extracts for close reading. Draw three columns: the question raised, the person or people who respond, and what remains unresolved. Compare Draupadi’s question in the assembly with Yudhishthira’s response to the Yaksha.",
    "questions": [
      "What does Draupadi ask about Yudhishthira’s authority to stake her? Why is the assembly’s response important?",
      "How can a question reveal a moral problem more effectively than a declaration?"
    ],
    "check": "A paragraph that supports a claim with a named passage. Discuss the assembly’s conduct without asking students to reenact the humiliation."
  },
  {
    "title": "The possibility of peace",
    "theme": "Diplomacy · loyalty · disagreement",
    "aim": "Evaluate the arguments that arise before the war and distinguish a character’s stated reasons from a reader’s interpretation.",
    "readings": [
      [
        5,
        "sanjaya"
      ],
      [
        5,
        "peace-assembly"
      ],
      [
        5,
        "karna-secret"
      ]
    ],
    "activity": "Create a decision table with the proposed settlement, the parties’ stated concerns and alternatives available in the text. In discussion, compare Krishna’s effort to reach a settlement with Karna’s obligations to Duryodhana.",
    "questions": [
      "What does the request for five villages reveal about the Pandavas’ negotiating position?",
      "What makes Karna’s choice difficult after learning about his birth? Can loyalty and justice come into conflict?"
    ],
    "check": "Students identify an alternative to war from the text and explain why the negotiation fails, using evidence rather than guessing motives."
  },
  {
    "title": "Arjuna’s dilemma and the Bhagavad Gita",
    "theme": "Philosophy · translation · interpretation",
    "aim": "Situate the Bhagavad Gita within the sixth book and interpret a verse using its narrative context and more than one translation.",
    "readings": [
      [
        6,
        "gita"
      ]
    ],
    "activity": "Read Bhagavad Gita 1.28–30, 2.47 and 18.63 in an identified translation. Compare two translations of 2.47; underline the words used for action and its results. Record how language choices affect the interpretation. Use the Gita guide and IIT Kanpur’s Gita Supersite for comparison.",
    "questions": [
      "What does Arjuna fear losing even if he wins the kingdom?",
      "How might two translations of 2.47 express the relation between action and its fruits differently?",
      "Why is it useful to read 18.63 alongside the opening dilemma?"
    ],
    "check": "A short comparison that names both translators and explains a difference in wording without presenting one interpretation as the only Hindu view."
  },
  {
    "title": "War, grief and the responsibilities of rulers",
    "theme": "Literature · consequences · political ethics",
    "aim": "Examine how the epic changes perspective from the conflict to those who bear its consequences.",
    "readings": [
      [
        7,
        "chakravyuha"
      ],
      [
        11,
        "field"
      ],
      [
        12,
        "renunciation"
      ],
      [
        12,
        "kingship"
      ]
    ],
    "activity": "Construct a two-column comparison: the promises and responsibilities before the conflict, and the questions raised after it. Use Gandhari’s perspective and Yudhishthira’s hesitation about ruling as evidence. Do not reenact violence.",
    "questions": [
      "Why does the narrative continue for so many books after the war?",
      "How does Gandhari’s grief complicate a simple account of victory?",
      "What duties does Bhishma associate with kingship, and how can we distinguish an ancient ideal of rule from a modern political system?"
    ],
    "check": "An evidence-led response comparing two voices in the epic, with context and a passage reference."
  },
  {
    "title": "Compassion, responsibility and the final journey",
    "theme": "Ethics · narrative closure",
    "aim": "Compare two stories about responsibility and explain why the epic tests its characters after their worldly success.",
    "readings": [
      [
        13,
        "gautami"
      ],
      [
        17,
        "dog"
      ],
      [
        18,
        "ordeal"
      ]
    ],
    "activity": "Make a comparison chart of the choices presented to Gautami and Yudhishthira, the alternatives they reject, and the responsibilities they accept. Finish with a short response on how the ending changes a reader’s understanding of dharma.",
    "questions": [
      "What distinction does the Gautami episode invite us to make between blame and causation?",
      "Why does Yudhishthira refuse to leave the dog behind?",
      "How does the final ordeal echo that choice?"
    ],
    "check": "A claim supported by two episodes, with a sentence explaining how their circumstances differ."
  }
];

const sources=[
 {name:'Kisari Mohan Ganguli — The Mahabharata (1883–1896)',href:'https://www.mahabharataonline.com/translation/',note:'Complete English translation, organised by book and section. Use it to find the original passage behind the narrative summaries.'},
 {name:'Bhandarkar Oriental Research Institute, Pune — Critical Edition',href:'https://bori.ac.in/department/mahabharata/',note:'Background to the Sanskrit Critical Edition, completed in 1966 after comparing manuscript traditions. Section numbering may differ from traditional editions.'},
 {name:'Gita Press, Gorakhpur — Mahabharata in six volumes',href:'https://gitapress.org/hi/product/mahabharata-in-six-volumes-hindi',note:'A traditional Sanskrit and Hindi edition for readers working in those languages.'},
 {name:'Gita Supersite, IIT Kanpur',href:'https://www.gitasupersite.iitk.ac.in/',note:'Sanskrit verses and multiple translations and commentaries on the Bhagavad Gita.'}
];
const stages=[
 {name:'From the dynasty to exile',range:[1,4],description:'Origins, the court, the forest and the final year in disguise.'},
 {name:'Negotiation and conflict',range:[5,10],description:'The search for peace, the Gita, the war and its immediate aftermath.'},
 {name:'Grief and restoration',range:[11,14],description:'Lament, kingship, ethics and the restoration of the kingdom.'},
 {name:'Departure and reunion',range:[15,18],description:'The elders, the end of the Yadava dynasty and the final journey.'}
];
const family=[
 ['Shantanu and Ganga','Their son Devavrata, known as Bhishma, renounces his claim to the throne.'],
 ['Shantanu and Satyavati','Their sons are Chitrangada and Vichitravirya. Satyavati is also the mother of Vyasa.'],
 ['Vyasa, Ambika, Ambalika and a palace attendant','Vyasa fathers Dhritarashtra with Ambika, Pandu with Ambalika and Vidura with a palace attendant, in the succession narrative.'],
 ['Dhritarashtra and Gandhari','Duryodhana, Dushasana and their siblings, including Duhshala.'],
 ['Pandu, Kunti and Madri','The five Pandavas: Yudhishthira, Bhima, Arjuna (Kunti); Nakula and Sahadeva (Madri). The epic narrates their divine parentage.'],
 ['Kunti and Karna','Kunti bears Karna through Surya before her marriage to Pandu. Karna is therefore the Pandavas’ elder half-brother.'],
 ['Draupadi and the Pandavas','Draupadi marries all five brothers; her questions in the assembly become central to the story.'],
 ['Arjuna and Subhadra','Their son Abhimanyu marries Uttara; their son Parikshit continues the Kuru line.']
];
const terms=[
 ['Parva (parvan)','A major book or division of the epic. Smaller subdivisions are often called upaparvas.'],
 ['Itihasa','A traditional designation for the Mahabharata and Ramayana. It carries religious and cultural significance beyond a modern genre label.'],
 ['Dharma','A context-dependent concept that can refer to duty, right conduct, law, order or responsibility. No single English word captures every use.'],
 ['Karma','Action, and in some contexts the consequences associated with action. Read its meaning within the passage.'],
 ['Rajadharma','The responsibilities and conduct of a ruler; a major subject in Shanti Parva.'],
 ['Moksha','Liberation; discussed through different philosophical teachings within the epic.']
];

function ReadingLink({book,anchor}:{book:number;anchor:string}){
 const guide=getParvaByBook(book);
 const section=guide?.sections.find(s=>s.id===anchor);
 if(!guide||!section)throw new Error('Missing educator reading: '+book+'#'+anchor);
 return <li><Link href={parvaHref(book,anchor)!}>{section.heading} <span aria-hidden="true">→</span></Link><small>{parvaBooks[book-1].name} · {section.reference}</small></li>;
}

export default function Page(){
 return <article className="educatorPage shell">
  <JsonLd data={{'@context':'https://schema.org','@type':'LearningResource',name:title,description,url:site.url+path,inLanguage:'en',isAccessibleForFree:true,learningResourceType:['Lesson plan','Reading guide','Worksheet'],educationalUse:['Instruction','Independent study'],audience:{'@type':'EducationalAudience',educationalRole:'teacher'},datePublished:updated,dateModified:updated,author:{'@type':'Organization',name:site.name,url:site.url},publisher:{'@id':site.url+'/#organization'},citation:sources.map(s=>s.href)}}/>
  <header className="educatorHeader">
   <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Educator resources',href:path}]}/>
   <div className="educatorHero">
    <div>
     <h1>Teaching the Mahabharata</h1>
     <p className="educatorDek">A reading companion for teachers, university students, Hindu education programmes and reading groups. Explore the epic through its stories, moral questions, philosophical dialogues and the people whose choices shape it.</p>
     <p className="educatorMeta">Six flexible lessons · 18 books · No sign-in required</p>
     <div className="educatorActions"><a className="educatorPrimary" href="#lessons">Explore the lessons</a><a className="educatorSecondary" href="/educator-resources/mahabharata-student-worksheet.txt" download>Download student worksheet</a><EducatorPrint/></div>
    </div>
    <figure><img src="/images/articles/vaikuntha-ekadashi/krishna-arjuna.webp" alt="Krishna and Arjuna together in their chariot at Kurukshetra" width="1200" height="675"/><figcaption>Krishna and Arjuna at Kurukshetra · RudraNāda illustration</figcaption></figure>
   </div>
   <nav className="educatorNav" aria-label="Educator resource contents"><a href="#teaching">Teaching notes</a><a href="#lessons">Lesson plans</a><a href="#books">The 18 Parvas</a><a href="#family">Family &amp; terms</a><a href="#assessment">Assessment</a><a href="#sources">Sources</a></nav>
  </header>
  <div className="educatorBody">
   <section id="teaching">
    <h2>Planning a class</h2>
    <p>The Mahabharata is traditionally attributed to Vyasa. Its central story concerns the sons of Pandu and Dhritarashtra, but the narrative expands far beyond their dispute: it contains stories told within stories, reflections on grief, questions of government and teachings on liberation. The Bhagavad Gita is situated within Bhishma Parva, the sixth book.</p>
    <p>This companion is designed for introductory university or senior secondary study, adult reading circles and temple education groups. No Sanskrit knowledge is needed. Teachers can adapt the readings to their students and to the traditions or translations they study. The RudraNāda guides provide original narrative summaries; for close reading, assign an identified translation or Sanskrit passage alongside them.</p>
    <div className="educatorPlanning">
     <div><h3>Suggested lesson structure</h3><p>45–60 minutes per lesson, with assigned reading beforehand. Begin with five minutes of context, allow time for close reading and paired work, then discuss and write a short evidence-based response.</p></div>
     <div><h3>Learning goals</h3><ul><li>Navigate the epic’s books and nested narratives.</li><li>Explain relationships and competing responsibilities.</li><li>Interpret a passage in context and cite an edition.</li><li>Compare different perspectives respectfully.</li></ul></div>
    </div>
    <p className="educatorNotice"><strong>For the classroom:</strong> Some episodes involve war, death, discrimination, coercion and the humiliation of Draupadi. Choose age-appropriate passages, provide context and alternatives where needed, and avoid reenacting distressing episodes. Study the epic as a living sacred tradition as well as literature; do not require students to adopt a religious belief.</p>
   </section>
   <section id="lessons">
    <h2>Six lesson plans</h2>
    <p>Use all six as a short course, or choose a single lesson. Every assigned reading links directly to the relevant episode rather than requiring students to search through an entire book.</p>
    <div className="educatorLessons">{lessons.map((lesson,i)=><section className="educatorLesson" id={'lesson-'+(i+1)} key={lesson.title}>
     <div className="educatorLessonHeader"><span>Lesson {i+1}</span><span>{lesson.theme}</span></div>
     <h3>{lesson.title}</h3>
     <p>{lesson.aim}</p>
     <div className="educatorLessonGrid">
      <div><h4>Assigned reading</h4><ul className="educatorReadings">{lesson.readings.map(([book,anchor])=><ReadingLink key={book+'-'+anchor} book={book} anchor={anchor}/>)}</ul>{i===3&&<p><Link className="ink" href="/bhagavad-gita">Bhagavad Gita guide →</Link></p>}</div>
      <div><h4>Classroom activity</h4><p>{lesson.activity}</p></div>
     </div>
     <h4>Discussion questions</h4><ol>{lesson.questions.map(q=><li key={q}>{q}</li>)}</ol>
     <p className="educatorCheck"><strong>Check for understanding:</strong> {lesson.check}</p>
    </section>)}</div>
   </section>
   <section id="books">
    <h2>Reading map: the eighteen Parvas</h2>
    <p>Start with the four broad phases of the narrative. The books are linked in traditional sequence; the selected lessons above are thematic, not a substitute for reading all eighteen.</p>
    <div className="educatorBookGroups">{stages.map(stage=><div key={stage.name}><h3>{stage.name}</h3><p>{stage.description}</p><ol start={stage.range[0]}>{parvaBooks.slice(stage.range[0]-1,stage.range[1]).map(book=><li key={book.slug}><Link href={parvaDirectoryPath+'/'+book.slug}>{book.name}</Link><small>{book.summary}</small></li>)}</ol></div>)}</div>
    <p><Link className="ink" href={parvaDirectoryPath}>Browse the full Mahabharata library →</Link> · <Link className="ink" href="/mahabharata/kurukshetra-war">War chronology →</Link></p>
   </section>
   <section id="family">
    <h2>Family relationships and key terms</h2>
    <p>Readers unfamiliar with the epic can use this family reference while following the changing generations and alliances.</p>
    <dl className="educatorFamily">{family.map(([name,note])=><div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}</dl>
    <p><Link className="ink" href="/mahabharata/characters">Explore the character encyclopedia →</Link> · <Link className="ink" href="/mahabharata/family-tree">Interactive Mahabharata family tree →</Link></p>
    <h3>Terms to introduce before reading</h3><dl className="educatorTerms">{terms.map(([term,note])=><div key={term}><dt>{term}</dt><dd>{note}</dd></div>)}</dl>
   </section>
   <section id="assessment">
    <h2>Worksheet and assessment</h2>
    <p>The editable student worksheet includes prompts for each lesson, space for passage references and a final comparative response. Download the plain-text copy for easy editing in a word processor, or print this teaching guide using the print option at the top of the page.</p>
    <a className="educatorPrimary" href="/educator-resources/mahabharata-student-worksheet.txt" download>Download student worksheet (.txt)</a>
    <h3>Suggested final assignment</h3><p>Choose two episodes from different books. In 400–600 words, explain how the characters face competing responsibilities, identify where they agree or differ, and defend an interpretation with at least two correctly attributed passage references. A shorter oral presentation or illustrated reading map can be offered as an alternative.</p>
    <h3>Assessment criteria</h3><dl className="educatorRubric"><div><dt>Understanding</dt><dd>Accurate account of the episodes and relevant relationships.</dd></div><div><dt>Evidence</dt><dd>Specific references to the books and the assigned text or translation.</dd></div><div><dt>Interpretation</dt><dd>A clear claim that considers the context and complexity of different viewpoints.</dd></div><div><dt>Communication</dt><dd>Coherent structure, respectful language and acknowledgment of sources.</dd></div></dl>
   </section>
   <section id="sources">
    <h2>Sources and editions</h2>
    <p>The Mahabharata has a long history of transmission through manuscripts, regional retellings, oral performance and devotional traditions. Chapter and section numbering varies across editions. RudraNāda’s linked guides use passage references to the Ganguli translation and selected traditional edition material; they are not a verse-by-verse critical edition or a peer-reviewed academic translation. Use the following reference works when assigning primary passages.</p>
    <ul className="educatorSources">{sources.map(s=><li key={s.href}><a href={s.href}>{s.name} ↗</a><p>{s.note}</p></li>)}</ul>
    <h3>Citing a passage</h3><p>Record the translator or edition, book, section or chapter, and the date accessed for an online source. For example: K. M. Ganguli (trans.), <em>The Mahabharata</em>, Book 17, section 3. For the Bhagavad Gita, give chapter and verse, such as 2.47, along with the translation used. If citing a RudraNāda summary, attribute it as a secondary reading guide rather than as the Sanskrit text.</p>
    <p className="educatorCitation"><strong>Suggested citation:</strong> RudraNāda. “Teaching the Mahabharata.” 30 December 2026. <a href={site.url+path}>{site.url+path}</a>.</p>
    <p className="educatorEditorial">Prepared by RudraNāda · <time dateTime={updated}>30 December 2026</time>. This independent introductory resource has not been endorsed by a university. Educators who have suggestions, corrections or questions about classroom use can contact <a href="mailto:pratap@rudranaada.com">pratap@rudranaada.com</a>.</p>
   </section>
  </div>
 </article>;
}
