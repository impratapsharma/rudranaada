import type {Character} from './mahabharata-characters';

const ce='https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/2_epic/mbh/sas/b01/b01c108.htm';
const southern='https://www.itihasa.io/mahabharata/1/131';
// Each row records a name attested in the Sanskrit catalogues, not an inferred individual biography.
// Fields: slug, reading name, Sanskrit name, CE verse (or Kumbhakonam verse), useful variant spellings.
const roster:[string,string,string,number,string?][]=[
 ['duhsaha','Duhsaha','दुःसह',2,'Duḥsaha, Dushsaha'],
 ['duhshala-prince','Duhshala (prince)','दुःशल',2,'Duḥśala, Duhsala'],
 ['jalasandha-kaurava','Jalasandha','जलसंध',2,'Jalasaṃdha, Jalasamdha'],
 ['sama','Sama','सम',2,'Sama'],['saha','Saha','सह',2,'Saha'],
 ['vinda-kaurava','Vinda (Kaurava)','विन्द',3,'Vinda'],['anuvinda-kaurava','Anuvinda (Kaurava)','अनुविन्द',3,'Anuvinda'],
 ['durdharsha','Durdharsha','दुर्धर्ष',3,'Durdharṣa'],['subahu-kaurava','Subahu','सुबाहु',3,'Subāhu, Suvahu'],
 ['dushpradharshana','Dushpradharshana','दुष्प्रधर्षण',3,'Duṣpradharṣaṇa'],['durmarshana','Durmarshana','दुर्मर्षण',3,'Durmarṣaṇa'],
 ['durmukha','Durmukha','दुर्मुख',3,'Durmukha'],['dushkarna','Dushkarna','दुष्कर्ण',3,'Duṣkarṇa'],['karna-kaurava','Karna (Kaurava)','कर्ण',3,'Karṇa, Kaurava Karna'],
 ['vivimshati','Vivimshati','विविंशति',4,'Viviṃśati, Vivinsati, Vivingsati'],['sulochana','Sulochana','सुलोचन',4,'Sulocana'],
 ['chitra-kaurava','Chitra','चित्र',4,'Citra'],['upachitra','Upachitra','उपचित्र',4,'Upacitra'],['chitraksha','Chitraksha','चित्राक्ष',4,'Citrākṣa'],
 ['charuchitra','Charuchitra','चारुचित्र',4,'Cārucitra'],['sharasana','Sharasana','शरासन',4,'Śarāsana, Sarasana'],
 ['durmada','Durmada','दुर्मद',5,'Durmada'],['dushpragaha','Dushpragaha','दुष्प्रगाह',5,'Duṣpragāha, Durvigaha (Southern reading)'],
 ['vivitsu','Vivitsu','विवित्सु',5,'Vivitsu'],['vikata','Vikata','विकट',5,'Vikaṭa, Vikatanana (Southern reading)'],
 ['urnanabha','Urnanabha','ऊर्णनाभ',5,'Ūrṇanābha'],['sunabha','Sunabha','सुनाभ',5,'Sunābha'],['nanda-kaurava','Nanda','नन्द',5,'Nanda, Nandaka'],['upananda','Upananda','उपनन्द',5,'Upananda, Upanandaka'],
 ['senapati','Senapati','सेनापति',6,'Senāpati'],['sushena-kaurava','Sushena (Kaurava)','सुषेण',6,'Suṣeṇa'],['kundodara','Kundodara','कुण्डोदर',6,'Kuṇḍodara'],['mahodara','Mahodara','महोदर',6,'Mahodara'],
 ['chitrabana','Chitrabana','चित्रबाण',6,'Citrabāṇa, Chitravana'],['chitravarma','Chitravarma','चित्रवर्मा',6,'Citravarman'],['suvarma','Suvarma','सुवर्मा',6,'Suvarman'],['durvimochana','Durvimochana','दुर्विमोचन',6,'Durvimocana'],
 ['ayobahu','Ayobahu','अयोबाहु',7,'Ayobāhu, Ayovahu'],['mahabahu-kaurava','Mahabahu','महाबाहु',7,'Mahābāhu, Mahavahu'],['chitranga-kaurava','Chitranga','चित्राङ्ग',7,'Citrāṅga'],['chitrakundala','Chitrakundala','चित्रकुण्डल',7,'Citrakuṇḍala'],
 ['bhimavega','Bhimavega','भीमवेग',7,'Bhīmavega'],['bhimabala','Bhimabala','भीमबल',7,'Bhīmabala, Bhimavala'],['balaki','Balaki','बलाकी',7,'Balākī'],['balavardhana','Balavardhana','बलवर्धन',7,'Balavardhana'],
 ['ugrayudha-kaurava','Ugrayudha','उग्रायुध',8,'Ugrāyudha'],['bhimakarma','Bhimakarma','भीमकर्मा',8,'Bhīmakarman'],['kanakayu','Kanakayu','कनकायु',8,'Kanakāyu, Kanakaya'],['dridhayudha','Dridhayudha','दृढायुध',8,'Dṛḍhāyudha'],
 ['dridhavarma','Dridhavarma','दृढवर्मा',8,'Dṛḍhavarman'],['dridhakshatra','Dridhakshatra','दृढक्षत्र',8,'Dṛḍhakṣatra'],['somakirti','Somakirti','सोमकीर्ति',8,'Somakīrti'],['anudara','Anudara','अनूदर',8,'Anūdara'],
 ['dridhasandha','Dridhasandha','दृढसंध',9,'Dṛḍhasaṃdha'],['jarasandha-kaurava','Jarasandha (Kaurava)','जरासंध',9,'Jarāsaṃdha'],['satyasandha','Satyasandha','सत्यसंध',9,'Satyasaṃdha'],['sada','Sada','सद',9,'Sadaḥ'],['suvak','Suvak','सुवाक्',9,'Suvāk'],['ugrashravas-kaurava','Ugrashravas (Kaurava)','उग्रश्रवा',9,'Ugraśravas, Ugrasravas'],['ashvasena-kaurava','Ashvasena (Kaurava)','अश्वसेन',9,'Aśvasena, Ugrasena (Southern reading)'],['senani','Senani','सेनानी',9,'Senānī'],['dushparajaya','Dushparajaya','दुष्पराजय',9,'Duṣparājaya'],
 ['aparajita','Aparajita','अपराजित',10,'Aparājita'],['panditaka','Panditaka','पण्डितक',10,'Paṇḍitaka, Kundashayi (Southern reading)'],['vishalaksha','Vishalaksha','विशालाक्ष',10,'Viśālākṣa'],['duravara','Duravara','दुरावर',10,'Durāvara, Duradhara (Southern reading)'],['dridhahasta','Dridhahasta','दृढहस्त',10,'Dṛḍhahasta'],['suhasta','Suhasta','सुहस्त',10,'Suhasta'],['vatavega','Vatavega','वातवेग',10,'Vātavega'],['suvarchas','Suvarchas','सुवर्चस्',10,'Suvarcas, Suvarchasa'],
 ['adityaketu','Adityaketu','आदित्यकेतु',11,'Ādityaketu'],['bahvashi','Bahvashi','बह्वाशी',11,'Bahvāśī, Vahvashin'],['nagadanta','Nagadanta','नागदन्त',11,'Nāgadanta, Nagadatta (Southern reading)'],['ugrayayin','Ugrayayin','उग्रयायिन्',11,'Ugrayāyin, Agrayayin (Southern reading)'],['kavachi','Kavachi','कवची',11,'Kavacī, Kavachin'],['nishangi','Nishangi','निषङ्गी',11,'Niṣaṅgī'],['pashi','Pashi','पाशी',11,'Pāśī'],['dandadhara','Dandadhara','दण्डधार',11,'Daṇḍadhāra'],['dhanurgraha','Dhanurgraha','धनुर्ग्रह',11,'Dhanurgraha, Dhanurdhara (Southern reading)'],
 ['ugra-kaurava','Ugra','उग्र',12,'Ugra'],['bhimaratha','Bhimaratha','भीमरथ',12,'Bhīmaratha'],['vira-kaurava','Vira','वीर',12,'Vīra'],['virabahu','Virabahu','वीरबाहु',12,'Vīrabāhu, Viravahu'],['alolupa','Alolupa','अलोलुप',12,'Alolupa'],['abhaya','Abhaya','अभय',12,'Abhaya'],['raudrakarma','Raudrakarma','रौद्रकर्मा',12,'Raudrakarman'],['dridharatha','Dridharatha','दृढरथ',12,'Dṛḍharatha'],
 ['anadhrishya','Anadhrishya','अनाधृष्य',13,'Anādhṛṣya'],['kundabhedi','Kundabhedi','कुण्डभेदी',13,'Kuṇḍabhedī, Kundabhedin'],['viravi','Viravi','विरावी',13,'Virāvī'],['dirghalochana','Dirghalochana','दीर्घलोचन',13,'Dīrghalocana'],['dirghabahu','Dirghabahu','दीर्घबाहु',13,'Dīrghabāhu, Dirghavahu'],['vyudhoru','Vyudhoru','व्यूढोरु',13,'Vyūḍhoru'],['kanakadhvaja','Kanakadhvaja','कनकध्वज',13,'Kanakadhvaja'],['kundashi','Kundashi','कुण्डाशी',14,'Kuṇḍāśī, Kundasi'],['virajas','Virajas','विरजस्',14,'Virajas, Viraja'],
 // Distinct names additionally present in the Southern recension. Number +100 identifies its verse.
 ['shala-kaurava','Shala','शल',104,'Śala, Sala'],['satva','Satva','सत्व',104,'Satwa'],['kundadhara','Kundadhara','कुण्डधार',107,'Kuṇḍadhāra'],['chitrayudha','Chitrayudha','चित्रायुध',108,'Citrāyudha'],['vrindaraka','Vrindaraka','वृन्दारक',108,'Vṛndāraka'],['krathana','Krathana','क्रथन',111,'Krathana'],['kundi','Kundi','कुण्डी',111,'Kuṇḍī, Kunda'],['pramatha','Pramatha','प्रमथ',113,'Pramatha'],['pramathi','Pramathi','प्रमाथी',113,'Pramāthī'],['dirgharoma','Dirgharoma','दीर्घरोम',113,'Dīrgharoma'],
];
export const kauravaRoster:Character[]=roster.map(([slug,name,sanskrit,verse,aliases])=>{
 const isSouthern=verse>100;
 const citation=isSouthern?`Kumbhakonam recension 1.131.${verse-100}`:`Critical Edition 1.108.${verse}`;
 let story=`Named in Vaiśampāyana’s catalogue of Dhritarashtra’s sons (${citation}). This is a roster entry; a separate life story is not asserted here.`;
 if(slug==='duhshala-prince')story+=' The masculine name Duḥśala occurs in the list; the princess Duḥśalā is named separately. The textual ambiguity is retained rather than silently conflated.';
 if(slug==='karna-kaurava')story+=' This name is in the Kuru roster; it is not the same entry as Karna, Kunti’s son and king of Anga.';
 if(slug==='jalasandha-kaurava'||slug==='sama'||slug==='mahabahu-kaurava')story+=' The Critical Edition repeats this name elsewhere in the list; we index it only once.';
 if(isSouthern)story+=' This is a separately attested reading in the Southern recension; it is not counted as proof of a distinct additional individual beyond the traditional hundred.';
 return {slug,name,sanskrit,aliases:aliases??name,group:'roster',role:'Name in the Kaurava family catalogue',family:'Listed among Dhritarashtra’s sons.',story,legacy:'',kind:'catalogue',refs:[[1,citation,isSouthern?southern:ce]],related:['dhritarashtra','gandhari','duryodhana']};
});
