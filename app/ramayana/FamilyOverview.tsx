'use client'
import {useState,type ReactNode} from 'react'
const households:{label:string;caption:string;families:{parents:string[];children:{name:string;spouse?:string;children?:string[];note?:string}[]}[]}[]=[
 {label:'Ayodhya',caption:'Dasharatha’s household and the four marriages',families:[
  {parents:['Dasharatha','Kausalya'],children:[{name:'Rama',spouse:'Sita',children:['Lava','Kusha']}]},
  {parents:['Dasharatha','Kaikeyi'],children:[{name:'Bharata',spouse:'Mandavi',children:['Taksha','Pushkala']}]},
  {parents:['Dasharatha','Sumitra'],children:[{name:'Lakshmana',spouse:'Urmila',children:['Angada of Ayodhya','Chandraketu']},{name:'Shatrughna',spouse:'Shrutakirti',children:['Subahu of Madhura','Shatrughatin']}]},
 ]},
 {label:'Before Rama',caption:'The descent of Ganga through five generations of Sagara’s house',families:[
  {parents:['Sagara'],children:[{name:'Asamanja',children:['Anshuman']}]},
  {parents:['Anshuman'],children:[{name:'Dilipa',children:['Bhagiratha']}]},
 ]},
 {label:'Mithila',caption:'Two brothers and their daughters, who marry the four princes',families:[
  {parents:['Janaka'],children:[{name:'Sita',spouse:'Rama',children:['Lava','Kusha']},{name:'Urmila',spouse:'Lakshmana'}]},
  {parents:['Kushadhvaja'],children:[{name:'Mandavi',spouse:'Bharata'},{name:'Shrutakirti',spouse:'Shatrughna'}]},
 ]},
 {label:'Kishkindha',caption:'Vali and Sugriva are brothers. Angada is Vali and Tara’s son.',families:[
  {parents:['Vali','Tara'],children:[{name:'Angada'}]},
  {parents:['Sugriva','Ruma'],children:[]},
  {parents:['Kesari','Anjana'],children:[{name:'Hanuman',note:'Vayu is his divine father.'}]},
 ]},
 {label:'Lanka',caption:'Vishrava is the father of Kubera and of Ravana’s branch of the family.',families:[
  {parents:['Sukesha'],children:[{name:'Malyavan'},{name:'Sumali',children:['Kaikasi']}]},
  {parents:['Pulastya'],children:[{name:'Vishrava'}]},
  {parents:['Vishrava'],children:[{name:'Kubera',note:'Half-brother of Ravana'}]},
  {parents:['Vishrava','Kaikasi'],children:[{name:'Ravana',spouse:'Mandodari',children:['Indrajit']},{name:'Kumbhakarna',children:['Kumbha','Nikumbha']},{name:'Vibhishana'},{name:'Shurpanakha'}]},
 ]},
 {label:'Forest families',caption:'The two birds, the teachers at Mithila and the visitor from Anga',families:[
  {parents:['Sampati'],children:[{name:'Suparshva',note:'Jatayu is his uncle.'}]},
  {parents:['Gautama','Ahalya'],children:[{name:'Shatananda'}]},
  {parents:['Vibhandaka'],children:[{name:'Rishyasringa',spouse:'Shanta'}]},
 ]},
]
export function FamilyOverview({choose}:{choose:(name:string)=>ReactNode}){
 const [branch,setBranch]=useState(0)
 const family=households[branch]
 const couple=(names:string[])=> <div className="rpCouple">{names.map((n,i)=><span key={n}>{i>0&&<span className="rpMarriage" aria-label="married to">↔</span>}{choose(n)}</span>)}</div>
 return <section className="rpOverview">
  <h2>Explore the families</h2>
  <div className="rpRow" aria-label="Family branches">{households.map((h,i)=><button key={h.label} type="button" aria-pressed={i===branch} className="rpControl" onClick={()=>setBranch(i)}>{h.label}</button>)}</div>
  <p>{family.caption}</p>
  <div className="rpHouseholds">
  {family.families.map((f,i)=><div className="rpHousehold" key={i}>
   {couple(f.parents)}
   {f.children.length>0&&<div className="rpDescendants"><small>Children</small><div className="rpOffspring">
    {f.children.map(c=><div key={c.name} className="rpBranch">{couple(c.spouse?[c.name,c.spouse]:[c.name])}{c.note&&<small>{c.note}</small>}{c.children&&<div className="rpDescendants"><small>Children</small>{c.children.map(choose)}</div>}</div>)}
   </div></div>}
  </div>)}
  </div>
  <p className="rpHelp">Select a person to view their other relatives and the story in which they appear.</p>
 </section>
}
