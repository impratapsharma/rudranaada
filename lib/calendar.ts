// 08:00 in India is 02:30 UTC. Use elapsed days from an anchor across month ends.
export const first = Date.parse('2026-12-25T08:00:00+05:30');
export const period = 2 * 86400000;
export function calendar<T extends {slug:string,publishedAt:string}>(entries:readonly T[],now:number) {
  const due = first + Math.floor((now-first)/period)*period;
  const dates = new Map(entries.map(a=>[Date.parse(a.publishedAt),a]));
  const live = entries.filter(a=>Date.parse(a.publishedAt)<=now)
    .sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
  const next = due + period;
  let gap = next;
  while(dates.has(gap)) gap+=period;
  const expected = dates.get(due);
  return {live, status:{
    checkedAt:new Date(now).toISOString(),
    dueAt:due>=first?new Date(due).toISOString():null,
    dueSlug:expected?.slug??null,
    missing:due>=first&&!expected,
    nextAt:new Date(next).toISOString(),
    readySlots:(gap-next)/period,
    firstUnfilled:new Date(gap).toISOString()
  }};
}
