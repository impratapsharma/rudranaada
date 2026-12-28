// Explicit holiday sprint, followed by the normal alternate-day 08:00 IST cadence.
export const first = Date.parse('2026-12-25T08:00:00+05:30');
export const period = 2 * 86400000;
export const burstSlots = ["2026-12-28T18:00:00+05:30","2026-12-28T21:00:00+05:30","2026-12-29T08:00:00+05:30","2026-12-29T18:00:00+05:30","2026-12-30T08:00:00+05:30","2026-12-30T18:00:00+05:30","2026-12-31T08:00:00+05:30","2026-12-31T18:00:00+05:30","2027-01-01T08:00:00+05:30","2027-01-01T18:00:00+05:30","2027-01-02T08:00:00+05:30","2027-01-02T18:00:00+05:30","2027-01-03T08:00:00+05:30","2027-01-03T18:00:00+05:30","2027-01-04T08:00:00+05:30","2027-01-04T18:00:00+05:30"].map(s=>Date.parse(s));
export const resume = Date.parse('2027-01-06T08:00:00+05:30');
const planned = [first, first+period, ...burstSlots];
export function isSlot(t:number){return planned.includes(t)||(t>=resume&&(t-resume)%period===0);}
export function isReferenceSlot(t:number){return burstSlots.includes(t)&&t!==Date.parse('2026-12-29T08:00:00+05:30');}
function nextSlot(t:number){
  const p=planned.find(s=>s>t);
  if(p!==undefined)return p;
  if(t<resume)return resume;
  return resume+(Math.floor((t-resume)/period)+1)*period;
}
export function calendar<T extends {slug:string,publishedAt:string}>(entries:readonly T[],now:number) {
  const due=now>=resume?resume+Math.floor((now-resume)/period)*period:
    [...planned].reverse().find(t=>t<=now);
  const dates=new Map(entries.map(a=>[Date.parse(a.publishedAt),a]));
  const live=entries.filter(a=>Date.parse(a.publishedAt)<=now)
    .sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
  const next=nextSlot(now);
  let gap=next, readySlots=0;
  while(dates.has(gap)){readySlots++;gap=nextSlot(gap);}
  const expected=due===undefined?undefined:dates.get(due);
  return {live,status:{
    checkedAt:new Date(now).toISOString(),
    dueAt:due===undefined?null:new Date(due).toISOString(),
    dueSlug:expected?.slug??null,
    missing:due!==undefined&&!expected,
    nextAt:new Date(next).toISOString(),
    readySlots,
    firstUnfilled:new Date(gap).toISOString()
  }};
}
