import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import styles from '../reading.module.css';

const path='/mahabharata/arjuna-wives-and-children';
export const metadata:Metadata={
  title:'Arjuna’s Four Wives and Their Sons | Mahabharata Family Tree',
  description:'Meet Draupadi, Ulupi, Chitrangada and Subhadra. Follow their sons from Indraprastha to Kurukshetra and the meeting of Arjuna and Babruvahana in Manipura.',
  alternates:{canonical:path}
};

const families=[
  ['draupadi','Draupadi','Shrutakarman','Panchala'],
  ['ulupi','Ulupi','Iravan','Naga family'],
  ['chitrangada','Chitrangada','Babruvahana','Manipura'],
  ['subhadra','Subhadra','Abhimanyu','Dvaraka']
];

export default function Page(){
  return <article className={'shell '+styles.guide}>
    <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Arjuna’s family',href:path}]}/>
    <h1>Arjuna’s four wives and their sons</h1>
    <p><Link href="/mahabharata/family-tree#person=arjuna&branch=heirs">Explore Arjuna’s family in the interactive tree →</Link></p>
    <p className={styles.lead}>When the royal horse reaches Manipura, a young king comes out with gifts to welcome his father. Arjuna looks at him and asks why he has come without his weapons.</p>
    <p>That young king is Babruvahana, the son of Arjuna and Chitrangada. To see why he grew up so far from his father, it helps to follow the four marriages that took Arjuna from Panchala to the Ganga, Manipura and Dvaraka.</p>
    <nav className={styles.family} aria-label="Arjuna’s family tree">
      <strong>Arjuna</strong>
      <div>{families.map(([id,wife,son,home])=><a href={'#'+id} key={id}>
        <small>{home}</small><b>{wife}</b><span>Son</span>{son}
      </a>)}</div>
    </nav>
    <section id="draupadi"><h2>Draupadi and Shrutakarman</h2>
      <p>Arjuna is dressed as a Brahmin when he steps forward to string the bow at Draupadi’s swayamvara. He hits the target. Draupadi goes with him and Bhima to the potter’s house where the brothers have taken shelter.</p>
      <p>Her marriage to all five brothers gives rise to a difficult household rule. If one brother intrudes while another is alone with Draupadi, the intruder must leave home. One day a Brahmin comes asking for his stolen cattle. Arjuna needs his weapons, and Yudhishthira is with Draupadi in the room where they are kept.</p>
      <p>He goes in, takes the weapons and recovers the cattle. Yudhishthira urges him to stay. Arjuna insists on keeping the agreement. The journey that follows brings two more families into his life.</p>
      <p>Draupadi has a son by each brother. The Adi Parva’s account of their births calls Arjuna’s son Shrutakarman. An earlier list calls him Shrutakirti.</p>
      <Link href="/music/draupadi-agni-ki-putri">Listen to Draupadi, Agni Ki Putri →</Link>
    </section>
    <section id="ulupi"><h2>Ulupi and Iravan</h2>
      <p>At the Ganga, Arjuna enters the water for his morning rites. Ulupi, daughter of the Naga king Kauravya, draws him into her father’s realm. When he speaks of his vow, she asks him to consider its precise terms. Was the agreement between the brothers meant to govern his conduct towards her?</p>
      <p>Their son <Link href="/mahabharata/characters#iravan">Iravan</Link> grows up among the Nagas. He joins the Pandavas at Kurukshetra and dies fighting Alambusha on the eighth day. In Tamil tradition he is also known as Aravan.</p>
    </section>
    <section id="chitrangada"><h2>Chitrangada and Babruvahana</h2>
      <p>Chitravahana, king of Manipura, has one child. He has raised his daughter Chitrangada to carry on his line. Before consenting to her marriage he asks Arjuna to agree that their son will belong to his grandfather’s house.</p>
      <p>Arjuna agrees. He spends three years in Manipura. When he resumes his travels, Babruvahana stays behind as heir. The next time the two meet in the story of the sacrificial horse, the boy has become the ruler of the land.</p>
    </section>
    <section id="subhadra"><h2>Subhadra and Abhimanyu</h2>
      <p>At a festival on Raivataka, Arjuna sees Krishna’s sister Subhadra. With Krishna’s help he takes her away in a chariot. Their arrival in Indraprastha presents another difficulty. How will Draupadi receive her?</p>
      <p>Subhadra changes her clothes, dresses as a cowherd woman and bows before Draupadi. Draupadi embraces her. Their meeting occupies only a few lines, yet it gives us a rare glimpse of the women making a place for each other in the same household.</p>
      <p>Their families meet again in Matsya, where <Link href="/mahabharata/characters#abhimanyu">Abhimanyu</Link> marries Uttara. Their son Parikshit is born after his father’s death on <Link href="/mahabharata/kurukshetra-war#day-13">the thirteenth day of battle</Link>. It is through Parikshit that Arjuna’s line continues on the throne of Hastinapura.</p>
    </section>
    <section id="manipura"><h2>Why did Babruvahana fight his father?</h2>
      <p>The horse that arrives in Manipura belongs to Yudhishthira’s Ashvamedha. Arjuna rides in its defence. Babruvahana sees a father to honour. Arjuna expects a king prepared to defend his territory.</p>
      <p>Ulupi urges the young man to take up arms. His arrow brings Arjuna down. Chitrangada finds her husband fallen and her son overcome by grief. She turns on Ulupi. Why had she wanted this fight?</p>
      <p>Ulupi brings forth a Naga jewel. At her direction Babruvahana places it on Arjuna’s chest, and Arjuna rises. Only then does Ulupi explain what she has heard from the Vasus. Arjuna owed a reckoning for his part in bringing down Bhishma behind Shikhandi. His defeat at the hands of his own son releases him from their curse.</p>
      <p>The encounter ends with an invitation. Arjuna asks Babruvahana to come to the sacrifice with both his mothers.</p>
    </section>
    <details className="editionNotes"><summary>Edition notes and sources</summary><div className="editionNotesBody">
      <p>Section numbers follow K. M. Ganguli’s English Mahabharata. Compare <a href="https://sacred-texts.com/book/the-mahabharata-book-1-adi-parva/section-lxiii">Adi Parva 63</a> with <a href="https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc4298.html">Adi Parva 223</a> for the two names of Draupadi’s son. They occupy the same place in the two lists.</p>
      <p>See also <a href="https://sacred-texts.com/book/the-mahabharata-book-1-adi-parva/section-ccxvii">Adi Parva 217</a> on the succession in Manipura, the Iravat episode of Bhishma Parva, and Ashvamedha Parva <a href="https://sacred-texts.com/book/the-mahabharata-book-14-aswamedha-parva/section-lxxix">79</a>, <a href="https://sacred-texts.com/book/the-mahabharata-book-14-aswamedha-parva/section-lxxx">80</a> and <a href="https://sacred-texts.com/book/the-mahabharata-book-14-aswamedha-parva/section-lxxxi">81</a>.</p>
    </div></details>
    <nav className="scriptLinks"><Link href="/mahabharata#family">The Kuru family</Link><Link href="/mahabharata/characters#arjuna">Arjuna’s profile</Link><Link href="/mahabharata/parvas/adi-parva">Adi Parva</Link></nav>
  </article>;
}
