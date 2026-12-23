import {calendar} from '@/lib/calendar';
import {editions} from '@/lib/editions';
export const dynamic='force-dynamic';
export function GET(){
  const {status}=calendar(editions,Date.now());
  return Response.json(status,{headers:{'Cache-Control':'no-store'}});
}
