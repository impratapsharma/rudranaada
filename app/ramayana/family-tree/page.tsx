import {Reading} from '../Reading'
import Explorer from '../Explorer'
export const metadata={"title": "Ramayana family tree", "description": "Trace six family branches, from Sagara and Bhagiratha to Rama’s sons. Choose a name to explore parents, siblings, spouses and children.", "alternates": {"canonical": "/ramayana/family-tree"}}
export default function Page(){return <Reading title="Ramayana family tree"><p>Trace six family branches, from Sagara and Bhagiratha to Rama’s sons. Choose a name to explore parents, siblings, spouses and children.</p>
<Explorer tree/></Reading>}
