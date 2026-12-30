import {Reading} from '../Reading'
import Explorer from '../Explorer'
export const metadata={"title": "Ramayana family tree", "description": "Choose a name to see that person’s relatives. Follow Sita to Janaka, then Kushadhvaja, to see how four marriages joined two royal houses.", "alternates": {"canonical": "/ramayana/family-tree"}}
export default function Page(){return <Reading title="Ramayana family tree"><p>Choose a name to see that person’s relatives. Follow Sita to Janaka, then Kushadhvaja, to see how four marriages joined two royal houses.</p>
<Explorer tree/></Reading>}
