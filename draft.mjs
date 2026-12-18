import { generateDraft } from '../../lib/claude.mjs';
export default async request=>{const result=await generateDraft({method:request.method,authorization:request.headers.get('authorization'),rawBody:request.method==='POST'?await request.text():''});return Response.json(result.body,{status:result.status,headers:{'cache-control':'no-store'}});};
