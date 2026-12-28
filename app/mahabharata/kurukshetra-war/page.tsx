import type {Metadata} from 'next';
import Link from 'next/link';
import {Breadcrumbs} from '@/components/Breadcrumbs';
import styles from '../reading.module.css';

const path='/mahabharata/kurukshetra-war';
export const metadata:Metadata={
  title:'The 18 Days of the Kurukshetra War, Day by Day',
  description:'Follow the Mahabharata war from Arjuna’s first doubts to the duel by the lake. Find the day Bhishma fell, the death of Abhimanyu and the last battle of Karna.',
  alternates:{canonical:path}
};

const days=[
  ['The sons of Virata','Arjuna asks Krishna to stop between the armies. In the ranks ahead he sees Bhishma and Drona. Their conversation before the fighting is the Bhagavad Gita. By evening two princes of Matsya are dead. Shalya kills Uttara and Bhishma kills Shveta.','Read the Bhagavad Gita','/bhagavad-gita'],
  ['Bhima faces the Kalingas','Arjuna presses towards Bhishma. Elsewhere the Kalinga forces close around Bhima. He tears through their ranks, and Bhishma has to come to their aid.'],
  ['Duryodhana questions Bhishma','Bhima’s arrow strikes Duryodhana. His charioteer carries him away and the Kaurava line begins to scatter. When Duryodhana returns, he accuses Bhishma of holding back out of affection for the Pandavas.'],
  ['Duryodhana loses eight brothers','Bhima kills eight of Dhritarashtra’s sons. That evening Duryodhana goes to Bhishma with a question. Why does his larger army keep losing ground? Once again Bhishma advises peace.'],
  ['Satyaki loses his sons','Ten sons of Satyaki challenge Bhurishravas. He kills them all. Their father goes after him, and the quarrel between the two men will surface again on the fourteenth day.'],
  ['An empty chariot','Dhrishtadyumna comes upon Bhima’s chariot and finds only the driver. Bhima has gone on foot into the Kaurava ranks with his mace. Dhrishtadyumna follows, finds him wounded and takes him onto his own chariot.'],
  ['Another loss in Matsya','Drona fights Virata and his son Shankha. When Shankha falls to Drona’s arrow, Virata has lost another son in the space of a week.'],
  ['Iravan falls','Iravan, the son of Arjuna and Ulupi, fights for the Pandavas. The rakshasa Alambusha kills him. Ghatotkacha hears the news and takes up the fight.','Iravan and his brothers','/mahabharata/arjuna-wives-and-children#ulupi'],
  ['A visit after sunset','Bhishma’s assault brings Krishna down from the chariot in anger. Arjuna holds him back. That night the Pandavas visit Bhishma himself and ask how they can defeat him. He tells them whom he will refuse to fight.'],
  ['Bhishma lays down his bow','Shikhandi advances with Arjuna behind him. Bhishma will not shoot at Shikhandi. Arjuna’s arrows bring the grandsire down and hold his body above the earth. Bhishma lives on, waiting for the sun’s northward course.','Listen to Bhishma’s Final Moments','/music/bhishmas-final-moments'],
  ['Drona is asked to take a prisoner','Duryodhana wants Yudhishthira captured alive. Drona comes close to reaching him, but Arjuna intervenes. The Kauravas now have a reason to draw Arjuna far away.'],
  ['An elephant in the Pandava ranks','The Samsaptakas challenge Arjuna away from the main battle. When he returns he faces Bhagadatta on his elephant Supratika. Krishna receives the Vaishnava weapon aimed at Arjuna, who then kills Bhagadatta.'],
  ['Abhimanyu enters the Chakravyuha','With Arjuna drawn away, Abhimanyu opens a passage into Drona’s formation. Jayadratha keeps the other Pandavas from following. Several warriors together strip Abhimanyu of his weapons and chariot. In the final mace fight, Dushasana’s son strikes the fatal blow. Arjuna vows to kill Jayadratha before sunset the next day.','Listen to Abhimanyu’s Last Battle','/music/abhimanyus-last-battle'],
  ['A deadline at sunset','Arjuna fights his way to Jayadratha and fulfils his vow. The fighting continues after dark. To stop Ghatotkacha, Karna spends the single-use weapon he had kept for Arjuna.','What Karna gave Indra in return','/articles/karna-mahabharata-story-text-popular-retellings#indra'],
  ['Drona hears his son’s name','Bhima kills an elephant named Ashwatthama and announces that Ashwatthama is dead. Drona turns to Yudhishthira for confirmation. The qualification that it was an elephant is lost to him. Drona lays down his weapons and Dhrishtadyumna kills him.'],
  ['Karna takes command','Karna leads the army for the first time. He defeats Nakula and lets him go. Before the war he had promised Kunti that, of her five Pandava sons, he would seek the life of Arjuna alone.','Listen to Surya Putra Karna','/music/surya-putra-karna'],
  ['The wheel sinks','Bhima kills Dushasana. Later, with Shalya driving his chariot, Karna faces Arjuna. A wheel sinks into the earth. Karna asks for time to lift it. Krishna recalls the wrongs done to Draupadi and Abhimanyu, and Arjuna’s arrow ends the duel.'],
  ['The duel by the lake','Yudhishthira kills Shalya. Sahadeva kills Shakuni. Duryodhana takes refuge in a lake before emerging to face Bhima with the mace. Bhima strikes him on the thigh, below the permitted line. Balarama, who taught them both, is furious.']
];

const commands=[
  {start:1,end:10,name:'Bhishma'}, {start:11,end:15,name:'Drona'},
  {start:16,end:17,name:'Karna'}, {start:18,end:18,name:'Shalya'}
];

export default function Page(){
  return <article className={'shell '+styles.guide}>
    <Breadcrumbs items={[{label:'Mahabharata',href:'/mahabharata'},{label:'Kurukshetra',href:path}]}/>
    <h1>The eighteen days at Kurukshetra</h1>
    <p className={styles.lead}>Bhishma leads the Kauravas for ten days. His three successors together command for just eight. Across the field, Dhrishtadyumna commands the Pandava army.</p>
    <nav className={styles.days} aria-label="Choose a day of battle">{days.map((d,i)=><a key={d[0]} href={'#day-'+(i+1)} aria-label={'Day '+(i+1)}>{i+1}</a>)}</nav>
    {commands.map(({start,end,name})=><section key={start}>
      <h2>{name} Parva</h2>
      {days.slice(start-1,end).map(([heading,body,label,url],i)=><div className={styles.day} key={heading} id={'day-'+(start+i)}>
        <b>Day {start+i}</b><div><h3>{heading}</h3><p>{body}</p>{url&&<Link href={url}>{label} →</Link>}</div>
      </div>)}
    </section>)}
    <h2>After the eighteenth day</h2>
    <p>The battlefield falls quiet. The Pandava camp is still full of sleeping men. That night Ashwatthama enters the camp while Kripa and Kritavarma stand at the entrances. Dhrishtadyumna and the sons of Draupadi die in the attack. The Mahabharata gives this night a book of its own, the Sauptika Parva.</p>
    <details className="editionNotes"><summary>Edition notes and sources</summary><div className="editionNotesBody">
      <p>The day count follows the changes of command in K. M. Ganguli’s Mahabharata. The night battle in which Ghatotkacha falls is included with day 14. The raid on the camp after day 18 belongs to the next book.</p>
      <p>{['Bhishma','Drona','Karna','Shalya','Sauptika'].map((name,i)=><span key={name}>{i>0?' · ':''}<a href={'https://sacred-texts.com/hin/m'+String(6+i).padStart(2,'0')+'/index.htm'}>{name} Parva</a></span>)}</p>
    </div></details>
    <nav className="scriptLinks"><Link href="/mahabharata/characters">Find a warrior</Link><Link href="/mahabharata/parvas">The eighteen Parvas</Link></nav>
  </article>;
}
