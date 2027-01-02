export const familyTreePath='/mahabharata/family-tree';
export const familyTreeUpdatedAt='2027-01-02';
export const familySections=[
 {id:'kuru',label:'Kuru dynasty',description:'From Shantanu and Bhishma to the rival royal households.'},
 {id:'ancestors',label:'Early ancestors',description:'The line of Yayati, Puru, Bharata and Kuru, with intervening generations omitted.'},
 {id:'pandavas',label:'Pandavas',description:'The five brothers, their divine births, Draupadi and the next generation.'},
 {id:'kauravas',label:'Kauravas & Karna',description:'Gandhari’s children, Yuyutsu and Karna’s birth and upbringing.'},
 {id:'heirs',label:'Arjuna & heirs',description:'Arjuna’s four marriages, his children and the surviving Kuru line.'},
 {id:'allies',label:'Allied families',description:'Krishna’s Yadava kin, Panchala, Matsya and the teachers.'}
] as const;
export type Branch=typeof familySections[number]['id'];
type PersonRow=[id:string,name:string,detail:string,aliases?:string];
const rows:PersonRow[]=[
 ['yayati','Yayati','Ancestor of the Puru and Yadu dynasties'],['devayani','Devayani','Daughter of Shukra'],['sharmishtha','Sharmishtha','Mother of Puru'],['yadu','Yadu','Son of Yayati and Devayani; ancestor of the Yadavas'],
 ['puru','Puru','Son of Yayati and Sharmishtha; heir to Yayati'],['dushyanta','Dushyanta','King of the Puru line'],['shakuntala','Shakuntala','Mother of Bharata'],['bharata','Bharata','Son of Dushyanta and Shakuntala','Sarvadamana'],['samvarana','Samvarana','Father of Kuru'],['tapati','Tapati','Mother of Kuru'],['kuru','Kuru','Ancestor of the Kuru dynasty'],['pratipa','Pratipa','Father of Shantanu, Devapi and Bahlika'],['devapi','Devapi','Elder brother of Shantanu'],['bahlika','Bahlika','Brother of Shantanu','Bahlik'],
 ['shantanu','Shantanu','King of Hastinapura','Santanu'],['ganga','Ganga','Mother of Bhishma','Ganga Devi'],['satyavati','Satyavati','Mother of Vyasa and two Kuru kings','Matsyagandha'],['parashara','Parashara','Sage and father of Vyasa','Parasara'],
 ['bhishma','Bhishma','Devavrata; renounced the throne','Devavrata Gangaputra'],['chitrangada-kuru','Chitrangada','Shantanu’s eldest son by Satyavati','Kuru king'],['vichitravirya','Vichitravirya','King; died without children'],['vyasa','Vyasa','Sage; fathered three Kuru princes through niyoga','Krishna Dvaipayana Veda Vyasa'],
 ['ambika','Ambika','Widow of Vichitravirya; mother of Dhritarashtra'],['ambalika','Ambalika','Widow of Vichitravirya; mother of Pandu'],['attendant','Palace attendant','Vidura’s mother; unnamed in the cited birth episode'],
 ['dhritarashtra','Dhritarashtra','Son of Ambika; husband of Gandhari','Dhritarashtra Dhritarastra'],['pandu','Pandu','Son of Ambalika; dynastic father of the Pandavas'],['vidura','Vidura','Son of the palace attendant; counsellor'],
 ['gandhari','Gandhari','Queen of Dhritarashtra'],['kunti','Kunti','Mother of Karna and three Pandavas','Pritha'],['madri','Madri','Mother of Nakula and Sahadeva'],
 ['duryodhana','Duryodhana','Eldest of Gandhari’s hundred sons','Suyodhana'],['dushasana','Dushasana','Brother of Duryodhana','Duhshasana Duhsasana'],['vikarna','Vikarna','Brother of Duryodhana'],['duhshala','Duhshala','Daughter of Gandhari','Dushala Dussala'],['other-kauravas','Other 97 sons','Collective entry; the textual name lists vary'],['yuyutsu','Yuyutsu','Son of Dhritarashtra by a Vaishya woman'],['vaishya-mother','Vaishya woman','Mother of Yuyutsu; unnamed in this account'],['jayadratha','Jayadratha','Husband of Duhshala; ruler of Sindhu'],['subala','Subala','King of Gandhara; father of Gandhari and Shakuni'],['shakuni','Shakuni','Gandhari’s brother'],['shalya','Shalya','Brother of Madri'],
 ['dharma','Dharma','Divine father of Yudhishthira','Yama Dharmaraja'],['vayu','Vayu','Divine father of Bhima','Wind god'],['indra','Indra','Divine father of Arjuna'],['ashvins','The Ashvins','Divine twins invoked by Madri','Ashwini Kumaras Nasatya Dasra'],['surya','Surya','Divine father of Karna','Sun god'],
 ['yudhishthira','Yudhishthira','Eldest Pandava','Dharmaraja Yudhisthira'],['bhima','Bhima','Second Pandava','Bhimasena Vrikodara'],['arjuna','Arjuna','Third Pandava; archer','Partha Dhananjaya'],['nakula','Nakula','Son of Madri'],['sahadeva','Sahadeva','Son of Madri'],
 ['karna','Karna','Kunti’s firstborn; raised by Adhiratha and Radha','Vasusena Radheya Angaraja'],['adhiratha','Adhiratha','Karna’s foster father'],['radha','Radha','Karna’s foster mother'],['vrishasena','Vrishasena','Eldest son of Karna'],
 ['sushena', 'Sushena', 'Son of Karna'],['satyasena', 'Satyasena', 'Son of Karna'],['chitrasena-karna', 'Chitrasena', 'Son of Karna'],['prasena', 'Prasena', 'Son of Karna'],['bhanusena', 'Bhanusena', 'Son of Karna'],
 ['draupadi','Draupadi','Wife of all five Pandavas; daughter of Drupada','Panchali Yajnaseni Krishnaa'],['prativindhya','Prativindhya','Son of Yudhishthira and Draupadi'],['sutasoma','Sutasoma','Son of Bhima and Draupadi'],['shrutakarman','Shrutakarman','Son of Arjuna and Draupadi; variant Shrutakirti','Srutakarma Srutakirti Shrutakirti'],['shatanika','Shatanika','Son of Nakula and Draupadi','Satanika'],['shrutasena','Shrutasena','Son of Sahadeva and Draupadi in the birth narrative','Srutasena Srutakarman'],
 ['devika','Devika','Wife of Yudhishthira'],['yaudheya','Yaudheya','Son of Yudhishthira and Devika'],['hidimbi','Hidimbi','Mother of Ghatotkacha','Hidimba Hidimva'],['ghatotkacha','Ghatotkacha','Son of Bhima and Hidimbi'],['valandhara','Valandhara','Princess of Kashi; wife of Bhima','Valadhara Balandhara'],['sarvaga','Sarvaga','Son of Bhima and Valandhara'],['karenumati','Karenumati','Wife of Nakula'],['niramitra','Niramitra','Son of Nakula and Karenumati'],['vijaya','Vijaya','Wife of Sahadeva'],['suhotra','Suhotra','Son of Sahadeva and Vijaya'],
 ['ulupi','Ulupi','Naga princess; wife of Arjuna'],['iravan','Iravan','Son of Arjuna and Ulupi','Aravan Irawan'],['chitrangada-manipura','Chitrangada of Manipura','Princess of Manipura; wife of Arjuna'],['babruvahana','Babruvahana','Son of Arjuna and Chitrangada','Babhruvahana'],['subhadra','Subhadra','Sister of Krishna and Balarama; wife of Arjuna'],['abhimanyu','Abhimanyu','Son of Arjuna and Subhadra'],['uttara','Uttara','Daughter of Virata; wife of Abhimanyu','Uttaraa Matsya princess'],['parikshit','Parikshit','Son of Abhimanyu; heir after the Pandavas','Parikshita Pariksit'],['madravati','Madravati','Wife of Parikshit; mother of Janamejaya'],['janamejaya','Janamejaya','Son of Parikshit; listener at the serpent sacrifice'],
 ['shura','Shura','Father of Vasudeva and Pritha (Kunti)','Shurasena Sura'],['kuntibhoja','Kuntibhoja','Kunti’s foster father'],['vasudeva','Vasudeva','Father of Krishna; brother of Kunti'],['devaki','Devaki','Mother of Krishna'],['rohini','Rohini','Mother of Balarama in the Yadava tradition'],['krishna','Krishna','Son of Vasudeva and Devaki; cousin of the Pandavas','Vasudeva Keshava Govinda'],['balarama','Balarama','Brother of Krishna','Baladeva'],
 ['rukmini','Rukmini','Wife of Krishna'],['pradyumna','Pradyumna','Son of Krishna and Rukmini'],['aniruddha','Aniruddha','Son of Pradyumna'],
 ['drupada','Drupada','King of Panchala'],['dhrishtadyumna','Dhrishtadyumna','Son of Drupada; Draupadi’s brother'],['shikhandi','Shikhandi','Child of Drupada','Sikhandin'],
 ['virata','Virata','King of Matsya'],['sudeshna','Sudeshna','Queen of Virata'],['uttara-prince','Uttara (prince)','Son of Virata; brother of the princess Uttara','Uttar'],
 ['drona','Drona','Teacher of the Kuru princes','Dronacharya'],['kripi','Kripi','Wife of Drona; sister of Kripa'],['kripa','Kripa','Brother of Kripi; teacher of the princes','Kripacharya'],['ashwatthama','Ashwatthama','Son of Drona and Kripi','Asvatthaman']
];
export type FamilyPerson={id:string;name:string;detail:string;aliases?:string};
export const familyPeople=rows.map(([id,name,detail,aliases])=>({id,name,detail,aliases}));
export const familyById=Object.fromEntries(familyPeople.map(p=>[p.id,p])) as Record<string,FamilyPerson>;
export type FamilyKind='birth'|'dynastic'|'niyoga'|'divine'|'foster'|'marriage'|'siblings'|'descent';
export const familyKindLabels:Record<FamilyKind,string>={birth:'Parentage',dynastic:'Dynastic family',niyoga:'Niyoga',divine:'Divine parentage',foster:'Raised by',marriage:'Marriage',siblings:'Siblings',descent:'Ancestral line'};
export type FamilyUnit={id:string;branch:Branch;title:string;parents:string[];children:string[];kind:FamilyKind;note:string;ref:string};
const adi='/mahabharata/parvas/adi-parva#';
const u=(id:string,branch:Branch,title:string,parents:string[],children:string[],kind:FamilyKind,note:string,ref:string):FamilyUnit=>({id,branch,title,parents,children,kind,note,ref});
export const familyUnits:FamilyUnit[]=[
 u('shantanu-ganga','kuru','Shantanu and Ganga',['shantanu','ganga'],['bhishma'],'birth','Bhishma is their surviving son. His vow of celibacy leaves him without descendants.',adi+'shantanu-bhishma'),
 u('shantanu-satyavati','kuru','Shantanu and Satyavati',['shantanu','satyavati'],['chitrangada-kuru','vichitravirya'],'birth','Chitrangada dies before Vichitravirya. Both are Bhishma’s half-brothers.',adi+'shantanu-bhishma'),
 u('satyavati-vyasa','kuru','Satyavati and Parashara',['satyavati','parashara'],['vyasa'],'birth','Vyasa is born before Satyavati marries Shantanu.',adi+'amsavatarana'),
 u('vichitravirya-marriages','kuru','Vichitravirya’s marriages',['vichitravirya','ambika','ambalika'],[],'marriage','Vichitravirya dies childless. His widows later bear heirs through the practice of niyoga.',adi+'succession'),
 u('vyasa-ambika','kuru','Dhritarashtra’s birth',['vyasa','ambika'],['dhritarashtra'],'niyoga','Vyasa fathers Dhritarashtra to continue the royal line of Vichitravirya.',adi+'succession'),
 u('vyasa-ambalika','kuru','Pandu’s birth',['vyasa','ambalika'],['pandu'],'niyoga','Vyasa fathers Pandu through Ambalika.',adi+'succession'),
 u('vyasa-vidura','kuru','Vidura’s birth',['vyasa','attendant'],['vidura'],'niyoga','The attendant sent in Ambika’s place bears Vidura.',adi+'succession'),
 u('yayati-yadu','ancestors','The Yadu line',['yayati','devayani'],['yadu'],'birth','Only the child relevant to this branch is shown. Krishna belongs to the later Yadava line.',adi+'ancestry'),
 u('yayati-puru','ancestors','The Puru line',['yayati','sharmishtha'],['puru'],'birth','Puru succeeds Yayati; the later Bharatas descend from his line.',adi+'ancestry'),
 u('puru-dushyanta','ancestors','From Puru to Dushyanta',['puru'],['dushyanta'],'descent','Many intervening generations are omitted.',adi+'ancestry'),
 u('dushyanta-shakuntala','ancestors','Dushyanta and Shakuntala',['dushyanta','shakuntala'],['bharata'],'birth','The Bharata dynasty takes its name from Bharata.',adi+'ancestry'),
 u('bharata-samvarana','ancestors','The Bharata line',['bharata'],['samvarana'],'descent','Many generations separate these kings.',adi+'ancestry'),
 u('samvarana-tapati','ancestors','Samvarana and Tapati',['samvarana','tapati'],['kuru'],'birth','Kuru gives his name to the later dynasty.',adi+'ancestry'),
 u('kuru-pratipa','ancestors','The line of Kuru',['kuru'],['pratipa'],'descent','Intervening rulers are omitted.',adi+'ancestry'),
 u('pratipa-sons','ancestors','The sons of Pratipa',['pratipa'],['devapi','bahlika','shantanu'],'birth','Shantanu continues the royal line in Hastinapura.',adi+'ancestry'),
 u('pandu-kunti','pandavas','Pandu and Kunti',['pandu','kunti'],['yudhishthira','bhima','arjuna'],'dynastic','Kunti invokes Dharma, Vayu and Indra respectively. The three sons belong to Pandu’s royal household.',adi+'births'),
 u('pandu-madri','pandavas','Pandu and Madri',['pandu','madri'],['nakula','sahadeva'],'dynastic','Madri invokes the Ashvins and gives birth to twins. They belong to Pandu’s royal household.',adi+'births'),
 u('dharma-yudhishthira','pandavas','Yudhishthira’s birth',['kunti','dharma'],['yudhishthira'],'divine','The epic narrates Dharma as the divine father.',adi+'births'),
 u('vayu-bhima','pandavas','Bhima’s birth',['kunti','vayu'],['bhima'],'divine','The epic narrates Vayu as the divine father.',adi+'births'),
 u('indra-arjuna','pandavas','Arjuna’s birth',['kunti','indra'],['arjuna'],'divine','The epic narrates Indra as the divine father.',adi+'births'),
 u('ashvins-twins','pandavas','The twins’ birth',['madri','ashvins'],['nakula','sahadeva'],'divine','The Ashvins are invoked together in the birth narrative.',adi+'births'),
 ...[
 ['yudhishthira','prativindhya'],['bhima','sutasoma'],['arjuna','shrutakarman'],['nakula','shatanika'],['sahadeva','shrutasena']
 ].map(([parent,child])=>u(parent+'-draupadi','pandavas',familyById[parent].name+' and Draupadi',[parent,'draupadi'],[child],'birth','One of the five Upapandavas. Names follow the later Adi Parva birth account; earlier lists differ.',adi+'haranaharana')),
 u('yudhishthira-devika','pandavas','Yudhishthira and Devika',['yudhishthira','devika'],['yaudheya'],'birth','The dynastic genealogy names their son Yaudheya.',adi+'ancestry'),
 u('bhima-hidimbi','pandavas','Bhima and Hidimbi',['bhima','hidimbi'],['ghatotkacha'],'birth','Ghatotkacha grows up away from the Kuru court.',adi+'hidimba'),
 u('bhima-valandhara','pandavas','Bhima and Valandhara',['bhima','valandhara'],['sarvaga'],'birth','The dynastic genealogy names their son Sarvaga.',adi+'ancestry'),
 u('nakula-karenumati','pandavas','Nakula and Karenumati',['nakula','karenumati'],['niramitra'],'birth','The dynastic genealogy names their son Niramitra.',adi+'ancestry'),
 u('sahadeva-vijaya','pandavas','Sahadeva and Vijaya',['sahadeva','vijaya'],['suhotra'],'birth','The dynastic genealogy names their son Suhotra.',adi+'ancestry'),
 u('dhritarashtra-gandhari','kauravas','Dhritarashtra and Gandhari',['dhritarashtra','gandhari'],['duryodhana','dushasana','vikarna','other-kauravas','duhshala'],'birth','Traditionally one hundred sons and a daughter. The other sons are linked to the textual roster.',adi+'births'),
 u('dhritarashtra-yuyutsu','kauravas','Yuyutsu’s birth',['dhritarashtra','vaishya-mother'],['yuyutsu'],'birth','Yuyutsu is a half-brother of Gandhari’s children.',adi+'births'),
 u('gandhara','kauravas','House of Gandhara',['subala'],['gandhari','shakuni'],'birth','Selected children; Shakuni is the maternal uncle of Gandhari’s children.',adi+'births'),
 u('duhshala-jayadratha','kauravas','Duhshala and Jayadratha',['duhshala','jayadratha'],[],'marriage','Their marriage connects the Kuru and Sindhu royal houses. Other descendants are not included here.',adi+'births'),
 u('karna-birth','kauravas','Karna’s birth',['kunti','surya'],['karna'],'divine','Karna is born before Kunti marries Pandu, making him the older maternal half-brother of Yudhishthira, Bhima and Arjuna.',adi+'births'),
 u('kunti-sons','kauravas','Kunti’s four sons',['karna','yudhishthira','bhima','arjuna'],[],'siblings','Karna is the eldest maternal half-brother of Kunti’s three sons in Pandu’s household.',adi+'births'),
 u('karna-upbringing','kauravas','Karna’s upbringing',['adhiratha','radha'],['karna'],'foster','Adhiratha and Radha raise Karna. Radheya means the son of Radha.',adi+'births'),
 u('karna-son','kauravas','Karna’s sons',['karna'],['vrishasena', 'sushena', 'satyasena', 'chitrasena-karna', 'prasena', 'bhanusena'],'birth','These six names follow Ganguli’s translation. The account of Bhanusena varies between editions.','/articles/karna-wife-sons-family-mahabharata#sons'),
 u('arjuna-draupadi-heirs','heirs','Arjuna and Draupadi',['arjuna','draupadi'],['shrutakarman'],'birth','The name Shrutakirti also occurs in the earlier catalogue.',adi+'haranaharana'),
 u('arjuna-ulupi','heirs','Arjuna and Ulupi',['arjuna','ulupi'],['iravan'],'birth','Iravan is also known as Aravan in Tamil traditions.',adi+'arjuna-exile'),
 u('arjuna-chitrangada','heirs','Arjuna and Chitrangada',['arjuna','chitrangada-manipura'],['babruvahana'],'birth','Babruvahana is raised as heir in Manipura, in his maternal grandfather’s line.',adi+'arjuna-exile'),
 u('arjuna-subhadra','heirs','Arjuna and Subhadra',['arjuna','subhadra'],['abhimanyu'],'birth','Their son Abhimanyu marries princess Uttara of Matsya.',adi+'subhadra'),
 u('abhimanyu-uttara','heirs','Abhimanyu and Uttara',['abhimanyu','uttara'],['parikshit'],'birth','Parikshit is born after Abhimanyu’s death and later succeeds the Pandavas.','/mahabharata/parvas/ashvamedhika-parva'),
 u('parikshit-madravati','heirs','Parikshit and Madravati',['parikshit','madravati'],['janamejaya'],'birth','The genealogy names Janamejaya, at whose sacrifice Vaishampayana recites the epic.',adi+'ancestry'),
 u('shura-family','allies','Shura’s family',['shura'],['kunti','vasudeva'],'birth','Selected children: Kunti and Vasudeva are siblings, so Krishna and the Pandavas are cousins in the royal family.',adi+'births'),
 u('kunti-adoption','allies','Kunti’s upbringing',['kuntibhoja'],['kunti'],'foster','Pritha is raised by Kuntibhoja and becomes known as Kunti.',adi+'births'),
 u('vasudeva-devaki','allies','Vasudeva and Devaki',['vasudeva','devaki'],['krishna'],'birth','Krishna belongs to the Yadava dynasty.',adi+'subhadra'),
 u('vasudeva-rohini','allies','Vasudeva and Rohini',['vasudeva','rohini'],['balarama'],'birth','Balarama is Krishna’s brother; the epic also identifies Subhadra as Krishna’s sister.',adi+'subhadra'),
 u('yadava-siblings','allies','Krishna’s siblings',['krishna','balarama','subhadra'],[],'siblings','The sibling relationship is shown without asserting a disputed detail about Subhadra’s mother.',adi+'subhadra'),
 u('krishna-rukmini','allies','Krishna and Rukmini',['krishna','rukmini'],['pradyumna'],'birth','Pradyumna is one of Krishna’s sons. The Yadava dynasty has additional branches.','/mahabharata/parvas/mausala-parva'),
 u('pradyumna-son','allies','Pradyumna’s son',['pradyumna'],['aniruddha'],'birth','Aniruddha is the grandson of Krishna.','/mahabharata/parvas/mausala-parva'),
 u('panchala','allies','House of Panchala',['drupada'],['draupadi','dhrishtadyumna','shikhandi'],'birth','Draupadi and Dhrishtadyumna emerge from a sacrificial fire in the epic. Shikhandi’s birth story is distinct.',adi+'swayamvara'),
 u('matsya','allies','House of Matsya',['virata','sudeshna'],['uttara','uttara-prince'],'birth','Selected children. Uttara the princess and Uttara the prince are distinct people.','/mahabharata/parvas/virata-parva'),
 u('madra-siblings','allies','House of Madra',['shalya','madri'],[],'siblings','Shalya is the maternal uncle of Nakula and Sahadeva.',adi+'births'),
 u('drona-kripi','allies','Drona and Kripi',['drona','kripi'],['ashwatthama'],'birth','Their son Ashwatthama fights for the Kauravas.',adi+'education'),
 u('kripa-kripi','allies','Kripa and Kripi',['kripa','kripi'],[],'siblings','The twins connect Drona’s household with Kripa.',adi+'education')
];
export const familySources=[
 {label:'K. M. Ganguli · Adi Parva, Sambhava Parva, Sections LXV–CXXV',href:'https://sacred-texts.com/hin/m01/index.htm',note:'Ancestry, Shantanu, the succession crisis, divine births and the Kuru households.'},
 {label:'K. M. Ganguli · Adi Parva, Section CCXXIII',href:'https://lalbaug.dharmasthan.in/books/mahabharata/adi-parva/section-223/hi',note:'Birth of Abhimanyu and the five sons of Draupadi. The later birth narrative supplies the names used in this tree.'},
 {label:'K. M. Ganguli · Adi Parva, extended royal genealogy',href:'https://en.wikisource.org/wiki/The_Mahabharata/Book_1%3A_Adi_Parva/Section_LXLV',note:'Marriage and child lists, including the additional Pandava marriages and the line of Parikshit and Janamejaya.'},
 {label:'GRETIL · Sanskrit Critical Edition, Adi Parva 1.108',href:'https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/2_epic/mbh/sas/b01/b01c108.htm',note:'Kaurava name list; see the character encyclopedia for the different textual witnesses.'},
 {label:'Bhandarkar Oriental Research Institute · Critical Edition',href:'https://bori.ac.in/department/mahabharata/',note:'Context for the Sanskrit Critical Edition and the diversity of the manuscript tradition.'}
];
