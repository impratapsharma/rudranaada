import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import {JsonLd} from '@/components/JsonLd';
import {FaqSection} from '@/components/FaqSection';
import {site} from '@/lib/site';

const updatedAt='2026-12-23';

export const metadata:Metadata={
  title:'Bhagavad Gita: 18 Chapters, Meaning & Key Teachings',
  description:'A guide to the Bhagavad Gita: its place in the Mahabharata, all 18 chapters, karma, jnana, bhakti, dhyana, key verses and Shankara’s commentary.',
  alternates:{canonical:'/bhagavad-gita'},
  authors:[{name:'Pratap Sharma',url:'/authors/pratap'}],
  robots:{index:true,follow:true},
  openGraph:{
    type:'article',
    title:'Bhagavad Gita: 18 Chapters, Meaning & Key Teachings',
    description:'A guide to Krishna and Arjuna’s dialogue on Kurukshetra, the 18 chapters, major teachings and how to read the Gita without reducing it to isolated quotes.',
    url:site.url+'/bhagavad-gita',
    modifiedTime:updatedAt
  },
  twitter:{
    card:'summary_large_image',
    title:'Bhagavad Gita: 18 Chapters, Meaning & Key Teachings',
    description:'A guide to the Bhagavad Gita, its 18 chapters and major teachings.'
  }
};

const chapters=[
  ['1','अर्जुनविषादयोग','Arjuna Viṣāda Yoga','Arjuna sees teachers, relatives and friends on both sides of the battlefield. His certainty collapses, and the teaching begins from a real moral crisis.'],
  ['2','साङ्ख्ययोग','Sāṅkhya Yoga','Krishna begins the central teaching: the Self is not destroyed with the body, wisdom requires steadiness, and action can be performed without slavery to its results.'],
  ['3','कर्मयोग','Karma Yoga','Why act at all? Krishna explains disciplined action, yajña, responsibility and action performed without selfish attachment.'],
  ['4','ज्ञानकर्मसंन्यासयोग','Jñāna-Karma-Sannyāsa Yoga','Knowledge, action and renunciation are brought together. Krishna speaks of divine manifestation, the many forms of yajña, and knowledge that burns bondage to action.'],
  ['5','कर्मसंन्यासयोग','Karma-Sannyāsa Yoga','The apparent conflict between renunciation and action is clarified. True renunciation is not merely stopping activity, but freedom from possessiveness and attachment.'],
  ['6','आत्मसंयमयोग','Ātma-Saṃyama / Dhyāna Yoga','The Gita turns to meditation: posture, moderation, attention, the restless mind, failure in yoga and the condition of the disciplined yogin.'],
  ['7','ज्ञानविज्ञानयोग','Jñāna-Vijñāna Yoga','Krishna explains His relation to prakṛti, māyā and the world, and distinguishes merely knowing about the divine from deeper realization.'],
  ['8','अक्षरब्रह्मयोग','Akṣara-Brahma Yoga','Arjuna asks about Brahman, action and remembrance at death. The chapter connects final remembrance with the orientation cultivated throughout life.'],
  ['9','राजविद्याराजगुह्ययोग','Rāja-Vidyā Rāja-Guhya Yoga','Called the royal knowledge and royal secret, this chapter joins metaphysics with devotion: the Lord pervades and sustains the world without being confined by it.'],
  ['10','विभूतियोग','Vibhūti Yoga','Krishna names divine manifestations through which Arjuna can learn to recognize the sacred in greatness, beauty, power, intelligence and order.'],
  ['11','विश्वरूपदर्शनयोग','Viśvarūpa-Darśana Yoga','Arjuna is granted the vision of the universal form. Wonder becomes terror as he sees creation, destruction and Time gathered into a single overwhelming vision.'],
  ['12','भक्तियोग','Bhakti Yoga','Arjuna asks about devotion to the personal Lord and contemplation of the imperishable. Krishna describes devotion and the qualities of a devotee dear to Him.'],
  ['13','क्षेत्रक्षेत्रज्ञविभागयोग','Kṣetra-Kṣetrajña-Vibhāga Yoga','The body and field of experience are distinguished from the knower of the field. The chapter also examines prakṛti, puruṣa and what the Gita calls knowledge.'],
  ['14','गुणत्रयविभागयोग','Guṇa-Traya-Vibhāga Yoga','Sattva, rajas and tamas are explained as the three guṇas of prakṛti. The question becomes not only which quality dominates us, but how one goes beyond all three.'],
  ['15','पुरुषोत्तमयोग','Puruṣottama Yoga','The image of the upside-down aśvattha tree frames saṃsāra. Krishna then teaches the perishable, the imperishable and the Supreme Person, Puruṣottama.'],
  ['16','दैवासुरसम्पद्विभागयोग','Daivāsura-Sampad-Vibhāga Yoga','The Gita contrasts qualities that lead toward freedom with qualities that deepen bondage, making ethics part of spiritual maturity rather than a separate subject.'],
  ['17','श्रद्धात्रयविभागयोग','Śraddhā-Traya-Vibhāga Yoga','Faith, food, sacrifice, austerity and giving are examined through the three guṇas. What we revere and how we practice reveal the texture of our mind.'],
  ['18','मोक्षसंन्यासयोग','Mokṣa-Sannyāsa Yoga','The final chapter gathers the entire teaching: action, knowledge, guṇas, svadharma, renunciation, devotion and surrender. Arjuna finally says his delusion is gone and he will act.']
];

const keyVerses=[
  ['2.20','The Self is not born and does not die. This is one of the Gita’s clearest statements that the deepest Self is not identical with the perishing body.'],
  ['2.47','Act, but do not make the fruits of action your possession. The verse is not an argument for indifference to results; it attacks bondage to results.'],
  ['2.48','Yoga is linked with equanimity: steadiness in success and failure changes the inner quality of action.'],
  ['3.19','Krishna again joins action with non-attachment, asking Arjuna to perform what must be done without clinging.'],
  ['4.7–8','The famous teaching on divine manifestation appears here: when dharma declines and adharma rises, Krishna speaks of manifesting for protection and restoration.'],
  ['4.34','Knowledge is approached through humility, inquiry and service to those who see the truth. The verse is central to the Gita’s understanding of teacher and student.'],
  ['6.5','The mind can become an ally or an obstacle. Spiritual discipline is not outsourced; one must participate in one’s own upliftment.'],
  ['10.20','Krishna identifies Himself as the Self seated in the hearts of beings, a major bridge between devotion and metaphysical teaching.'],
  ['11.32','In the universal-form vision, Krishna identifies Himself with Time, bringing Arjuna face to face with destruction on a cosmic scale.'],
  ['12.13–14','Compassion, absence of hatred, freedom from possessiveness, steadiness and devotion are among the qualities of the devotee Krishna calls dear.'],
  ['18.66','The Gita’s final movement culminates in taking refuge in Krishna. Different Vedānta traditions interpret the theological implications differently, so commentary matters here.'],
  ['18.73','Arjuna’s response is practical: his confusion has been dispelled and he is ready to act. The Gita ends the crisis by returning him to responsibility.']
];

const faq=[
  {question:'What is the Bhagavad Gita?',answer:'The Bhagavad Gita is a dialogue between Sri Krishna and Arjuna within the Bhishma Parva of the Mahabharata. It begins just before the Kurukshetra war, when Arjuna is overcome by grief and moral confusion.'},
  {question:'How many chapters are in the Bhagavad Gita?',answer:'The Bhagavad Gita has 18 chapters. The commonly received text is usually counted as 700 verses, although manuscript and recension traditions can produce a small variation in verse counting.'},
  {question:'Is the Bhagavad Gita only about Karma Yoga?',answer:'No. Karma Yoga is central, but the Gita also teaches knowledge, meditation, devotion, the Self, Ishvara, prakriti, the three gunas, renunciation and liberation. The text repeatedly integrates these themes rather than presenting them as sealed compartments.'},
  {question:'Where is the Bhagavad Gita in the Mahabharata?',answer:'It occurs in the Bhishma Parva, immediately before the great war fully begins. Chapter numbering differs across editions and recensions, so verse references are more stable when citing the Gita itself by chapter and verse.'},
  {question:'Did Adi Shankaracharya write a commentary on the Bhagavad Gita?',answer:'Yes. Shankara’s Bhagavad Gita Bhashya is the earliest known complete extant commentary on the Gita. Sringeri’s Advaita Sharada preserves the Sanskrit text and commentary online.'},
  {question:'What is the best way to start reading the Bhagavad Gita?',answer:'Read the dialogue in sequence at least once. Chapter 2 gives a broad map, but later chapters refine and sometimes reframe earlier ideas. Use a reliable Sanskrit text and compare more than one traditional commentary when a verse carries major philosophical weight.'}
];

const sources=[
  ['Advaita Sharada · Sringeri','https://advaitasharada.sringeri.net/read/bhagavadgita-bhashya/1/','Sanskrit Bhagavad Gita Bhashya of Adi Shankaracharya with chapter navigation and traditional commentary.'],
  ['Sharada Granthalaya · Sringeri','https://books.sringeri.net/products/the-bhagavad-gita','Sringeri’s description of the Gita with the English translation of Adi Shankaracharya’s Bhashya by Alladi Mahadeva Sastri.'],
  ['Gita Supersite · IIT Kanpur','https://www.gitasupersite.iitk.ac.in/srimad/intro','Sanskrit text, chapter structure, translations and multiple classical commentaries.'],
  ['Sringeri · Gita Jayanti','https://www.sringeri.net/events/gita-jayanti-celebrations-2017','Institutional record of full Gita recitation and the 700-verse recitation tradition.']
];

export default function Page(){
  const citation=sources.map(source=>source[1]);
  return <article className="ramayanaGuide">
    <JsonLd data={[
      {'@context':'https://schema.org','@type':'Article',headline:'Bhagavad Gita: 18 Chapters, Meaning & Key Teachings',description:'A guide to the Bhagavad Gita, its place in the Mahabharata, 18 chapters and major teachings.',mainEntityOfPage:site.url+'/bhagavad-gita',dateModified:updatedAt,inLanguage:'en-IN',author:{'@type':'Person','@id':site.url+'/authors/pratap#person',name:'Pratap Sharma',url:site.url+'/authors/pratap'},publisher:{'@id':site.url+'/#organization'},citation},
      {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))}
    ]}/>

    <header className="guideHero shell">
      <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Bhagavad Gita',href:'/bhagavad-gita'}]}/>
      <h1>Bhagavad Gita</h1>
      <p className="guideDek">In chapter 2, Arjuna asks Krishna to be his teacher. By chapter 18, Krishna has one question for him. Has his confusion cleared?</p>
      <div className="scriptLinks"><a href="#eighteen-chapters">All 18 chapters</a><a href="#key-verses">Key verses</a><a href="#shankara">Shankara’s commentary</a></div>
      <div className="guideMeta"><span>By <Link href="/authors/pratap">Pratap Sharma</Link></span><span>Updated <time dateTime={updatedAt}>23 December 2026</time></span></div>
    </header>

    <div className="shell guideLayout">
      <aside className="guideSidebar">
        <nav className="guideContents" aria-label="On this page">
          <strong>On this page</strong>
          <ol>
            <li><a href="#where-it-begins">Where the Gita begins</a></li>
            <li><a href="#eighteen-chapters">The 18 chapters</a></li>
            <li><a href="#main-teachings">Main teachings</a></li>
            <li><a href="#key-verses">Key verses</a></li>
            <li><a href="#shankara">Shankara and the Gita</a></li>
            <li><a href="#how-to-read">How to read it</a></li>
            <li><a href="#questions">Questions</a></li>
            <li><a href="#sources">Sources</a></li>
          </ol>
        </nav>
      </aside>

      <div className="guideBody">
        <section id="where-it-begins">
          <h2>Why does Arjuna lay down his bow?</h2>
          <p>Krishna brings the chariot to a halt in front of Bhishma and Drona. Arjuna sees the men who brought him up and taught him how to fight. He asks what good a kingdom would do him if he had to kill the people he would share it with.</p>
          <p>This conversation between <Link href="/mahabharata/characters#krishna">Krishna</Link> and <Link href="/mahabharata/characters#arjuna">Arjuna</Link> takes place in the Bhishma Parva of the <Link href="/mahabharata">Mahabharata</Link>. In verse 2.7, Arjuna asks Krishna to tell him what will truly benefit him. The commonly received text of the Gita contains 700 verses.</p>
        </section>

        <section id="eighteen-chapters">
          <div className="eyebrow">A reader’s map</div>
          <h2>The eighteen chapters of the Bhagavad Gita</h2>
          <p>Chapter titles can vary slightly across editions and traditions. The names below follow the widely used Sanskrit chapter traditions. Their value is navigational: the argument of the Gita continues across chapters and should not be boxed into eighteen unrelated topics.</p>
          <div className="guideTableScroll" role="region" aria-label="Bhagavad Gita chapters" tabIndex={0}>
            <table>
              <caption>All 18 chapters with a short reading guide</caption>
              <thead><tr><th scope="col">Chapter</th><th scope="col">Name</th><th scope="col">What changes here</th></tr></thead>
              <tbody>{chapters.map(([number,sanskrit,name,summary])=><tr key={number}><th scope="row">{number}</th><td><strong>{sanskrit}</strong><p>{name}</p></td><td>{summary}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section id="main-teachings">
          <h2>What does Krishna teach Arjuna?</h2>
          <p><strong>Ātman.</strong> In 2.22, Krishna compares the body to worn clothes. Just as a person puts on fresh clothes, the embodied Self takes on another body.</p>
          <p><strong>Karma yoga.</strong> If Arjuna cannot control the result of a battle, why fight at all? Read <Link href="/articles/bhagavad-gita-2-47-meaning-karma-yoga">verse 2.47</Link> to the end. Krishna also warns him against inaction.</p>
          <p><strong>Jñāna.</strong> Chapter 13 calls the body a field, or kṣetra. Who knows what happens in that field? Krishna calls the knower kṣetrajña.</p>
          <p><strong>Dhyāna.</strong> Arjuna compares controlling the mind to holding back the wind. In <Link href="/articles/bhagavad-gita-6-35-meaning-restless-mind">6.35</Link>, Krishna acknowledges the difficulty and recommends practice and detachment.</p>
          <p><strong>Bhakti.</strong> In <Link href="/articles/bhagavad-gita-9-26-patram-pushpam-phalam-toyam">9.26</Link>, Krishna names four things a devotee can offer him. Even a leaf offered with devotion is enough.</p>
          <p><strong>The guṇas.</strong> In chapter 14, Krishna explains how sattva, rajas and tamas bind a person through attachment to happiness and knowledge, to action, or to negligence and sleep.</p>
          <p><strong>Svadharma.</strong> Verse 18.47 returns to Arjuna’s predicament. Krishna says that carrying out one’s own duty imperfectly is preferable to performing someone else’s well.</p>
        </section>

        <section id="key-verses">
          <h2>Twelve key verses</h2>
          <div className="referenceList">{keyVerses.map(([verse,note])=><div className="referenceItem" key={verse}><div className="referenceVerse">Bhagavad Gita {verse}</div><p>{note}</p></div>)}</div>
          <div className="guideRelated">
            <h2>Related stories and music</h2>
            <ul>
              <li><Link href="/articles/why-krishna-showed-arjuna-vishvarupa-bhagavad-gita">Why Krishna showed Arjuna the Viśvarūpa →</Link></li>
              <li><Link href="/music/uth-parth">Uth Parth: Kurukshetra, lyrics and Gita references →</Link></li>
              <li><Link href="/deities/krishna">Explore the Krishna guide →</Link></li>
              <li><Link href="/festivals/gita-jayanti">Gita Jayanti guide →</Link></li>
            </ul>
          </div>
        </section>

        <section id="shankara">
          <h2>Adi Shankaracharya’s Gita Bhashya</h2>
          <p>In his commentary on 2.47, Shankara asks what Arjuna is qualified to do at this point in the conversation. His answer helps explain why Krishna asks Arjuna to act even after teaching him about the Self.</p>
          <p>For Shankara, action performed without craving the result helps prepare the mind for knowledge. His commentary belongs to the Advaita tradition, which studies the Gita alongside the Upanishads and the Brahma Sutras.</p>
          <p><Link href="/articles/adi-shankaracharya-life-sannyasa-peethams">Read about Adi Shankaracharya’s life and teachers →</Link></p>
        </section>

        <section id="how-to-read">
          <h2>Three verses to read together</h2>
          <p>Read Arjuna’s request for guidance in 2.7. Turn to 18.63, where Krishna asks him to consider what he has heard and decide for himself. Then read Arjuna’s reply in 18.73. What has changed since he put down his bow?</p>
          <p>To compare commentaries, start with <Link href="/articles/bhagavad-gita-18-66-sarva-dharman-parityajya-meaning">Krishna’s invitation to take refuge in him</Link>.</p>
        </section>

        <div id="questions"><FaqSection items={faq}/></div>

        <section id="sources" className="guideSources">
          <div className="eyebrow">Primary text and traditional references</div>
          <h2>Sources used for this guide</h2>
          <p>We favour stable institutional or scholarly text repositories for the Sanskrit and traditional commentary. Interpretive claims are identified as interpretation rather than silently presented as the only possible reading.</p>
          <ul>{sources.map(([label,href,note])=><li key={href}><a href={href} target="_blank" rel="noreferrer"><strong>{label} ↗</strong></a><p>{note}</p></li>)}</ul>
        </section>
      </div>
    </div>
  </article>;
}
