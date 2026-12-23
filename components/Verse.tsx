import Link from 'next/link';
const readings=[
  ['9.26','पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।','तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥','patraṃ puṣpaṃ phalaṃ toyaṃ yo me bhaktyā prayacchati | tad ahaṃ bhaktyupahṛtam aśnāmi prayatātmanaḥ ||','When someone offers Me a leaf, a flower, a fruit or water with devotion, I accept that offering from a pure heart.','9-26-patram-pushpam-phalam-toyam'],
  ['6.35','असंशयं महाबाहो मनो दुर्निग्रहं चलम् ।','अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ॥','asaṃśayaṃ mahābāho mano durnigrahaṃ calam | abhyāsena tu kaunteya vairāgyeṇa ca gṛhyate ||','Arjuna, the restless mind is indeed difficult to restrain. With practice and detachment, you can bring it under control.','6-35-meaning-restless-mind'],
  ['2.47','कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।','मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥','karmaṇy evādhikāras te mā phaleṣu kadācana | mā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi ||','You have a right to act. You can never claim the fruits of your actions. Do not make reward your motive or grow attached to inaction.','2-47-meaning-karma-yoga'],
  ['18.66','सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।','अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥','sarva-dharmān parityajya mām ekaṃ śaraṇaṃ vraja | ahaṃ tvāṃ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ ||','Let go of all dharmas and take refuge in Me alone. I will free you from all sin. Do not grieve.','18-66-sarva-dharman-parityajya-meaning']
];
export function Verse(){
  const day=Math.floor((Date.now()+19800000)/86400000);
  const [ref,a,b,iast,meaning,slug]=readings[day%readings.length];
  return <section className="verseBand"><div className="shell">
    <div><h2>Today’s shloka</h2><Link href={'/articles/bhagavad-gita-'+slug}>Bhagavad Gita {ref} →</Link></div>
    <div><p lang="sa">{a}<br/>{b}</p><details><summary>Roman script</summary><p lang="sa-Latn">{iast}</p></details></div>
    <p>{meaning}</p>
  </div></section>
}
