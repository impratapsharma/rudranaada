import {Reading} from '../Reading'
import Link from 'next/link'
export const metadata={"title": "Who married whom at Mithila?", "description": "Rama marries Sita, Lakshmana marries Urmila, Bharata marries Mandavi and Shatrughna marries Shrutakirti. The wedding takes a day. Getting all eight people to the same place takes much longer.", "alternates": {"canonical": "/ramayana/four-marriages"}}
export default function Page(){return <Reading title="Who married whom at Mithila?"><p>Rama marries Sita, Lakshmana marries Urmila, Bharata marries Mandavi and Shatrughna marries Shrutakirti. The wedding takes a day. Getting all eight people to the same place takes much longer.</p>
<section><h2>A bow that takes a cart to move</h2>
<p>Rama and Lakshmana arrive with Vishvamitra. The other two princes are still at home. Janaka has been telling his guests about the daughter he found while opening a furrow in the earth. He has also had to tell them what happened when earlier suitors failed the test he set for her hand.</p>
<p>The men who could barely move Shiva’s bow had enough strength between them to besiege Mithila. Janaka remembers a year in which his supplies ran low. It helps to know that history when the great chest comes rolling in. Asking a stranger to lift the bow has already cost this city dearly.</p>
<p>Rama asks to handle it. He lifts it, strings it and draws it until it breaks. The sound throws the company into confusion. The first practical consequence is a journey. Messengers must go to Ayodhya for Dasharatha.</p>
<Link className="ink" href="/ramayana/bala-kanda#marriage">Read Bala Kanda →</Link></section>
<section><h2>Two fathers tell their histories</h2>
<p>With Dasharatha present, Vasishtha recites the ancestry of the princes of Ayodhya. Janaka answers with the history of his own house. Listen for the point at which the recital reaches two brothers. The younger is Kushadhvaja, whom Janaka installed at Sankashya after defeating its king.</p>
<p>Janaka offers Sita to Rama and Urmila to Lakshmana. It is Vishvamitra who speaks up for the other pair. Kushadhvaja has two daughters. Bharata and Shatrughna are here too. Why should the two houses leave the alliance half made?</p>
<Link className="ink" href="/ramayana/bala-kanda#marriage">Read Bala Kanda →</Link></section>
<section><h2>The order at the fire</h2>
<p>In Bala Kanda 72–73 the proposals become four separate acts. Janaka places Sita before Rama and asks him to take her hand. Water accompanies the gift. Then he calls Lakshmana to Urmila, Bharata to Mandavi and Shatrughna to Shrutakirti. The couples go around the fire.</p>
<p>A small distinction gets lost when all four brides are called sisters. Sita and Urmila belong to Janaka’s household. Mandavi and Shrutakirti are their first cousins. On the Ayodhya side the four grooms share one father and have three mothers.</p>
<Link className="ink" href="/ramayana/family-tree#sita">Read the family tree →</Link></section>
<section><h2>Sita remembers it differently</h2>
<p>Years later, deep in exile, Anasuya has a request for her guest. She has heard how Sita came to marry Rama. Would Sita tell it herself?</p>
<p>In Sita’s account we enter the room where a father worries as his daughter grows up. She remembers being lifted out of the earth, received into the family and brought up with affection. She also remembers a pause after the breaking of the bow. Rama wanted his father’s consent. What occupied a delegation of messengers in the earlier telling becomes, in hers, a detail about the man she married.</p>
<Link className="ink" href="/ramayana/ayodhya-kanda#anasuya">Read Ayodhya Kanda →</Link></section>

<section><h2>The two households after Mithila</h2><p>To see where the four couples go, start with the two princes who leave Ayodhya soon after the weddings. Yudhajit is the brother of Kaikeyi. Bharata is going to his maternal family. Shatrughna goes with him because of the bond between the two princes. It is this journey that places both of them outside the city on the night the succession changes.</p>
<div className="rpPairs">{[
 ['Rama','Sita','Kausalya','Janaka','Lava and Kusha','singers'],
 ['Lakshmana','Urmila','Sumitra','Janaka','Angada and Chandraketu','departures'],
 ['Bharata','Mandavi','Kaikeyi','Kushadhvaja','Taksha and Pushkala','departures'],
 ['Shatrughna','Shrutakirti','Sumitra','Kushadhvaja','Subahu and Shatrughatin','sarayu']
].map(([a,b,m,f,c,id])=><div key={a}><h3><Link className="ink" href={'/ramayana/characters#'+a.toLowerCase()}>{a}</Link> and <Link className="ink" href={'/ramayana/characters#'+b.toLowerCase()}>{b}</Link></h3><p>{m}’s son and {f}’s daughter</p><Link className="ink" href={'/ramayana/uttara-kanda#'+id}>{c} →</Link></div>)}</div>
<p>There are two princes named Angada. The one who takes the southern search party to the sea is the son of Tara and Vali. The one for whom Lakshmana must later find a kingdom belongs to the next generation of the Ayodhya household.</p></section>
<section><h2>What does Valmiki tell us about Urmila?</h2><p>Janaka calls her by name at the fire and asks Lakshmana to take her hand. Years later, when Lakshmana chooses exile, the farewell the poet gives at length is the one between him and Sumitra. Urmila’s experience of the intervening years is largely left to the imagination.</p><p>One much-loved account gives her the sleep that Lakshmana forgoes while standing guard. Compare it with the first night beside the Ganga. Guha offers to keep watch, and Lakshmana explains why he cannot sleep while the couple lie on the ground. The conversation lasts through the night. There is no exchange of sleep in that scene.</p><Link className="ink" href="/ramayana/ayodhya-kanda#guha">The night Guha and Lakshmana spend together →</Link></section>
</Reading>}
