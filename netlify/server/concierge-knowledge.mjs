import knowledge from '../../shared/concierge-knowledge.json' with { type: 'json' };
import { topics } from '../../shared/concierge.mjs';
const stop = new Set('a an the is are do does can i my me you your it this that for to of in on and or with what how much about would like will get have be'.split(' '));
const words = text => (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(w => w.length > 2 && !stop.has(w));
export const documents = knowledge.documents;
export function retrieve(question, context = []) {
  const current = [...new Set(words(question))];
  const prior = [...new Set(words(context.map(c => c.question).join(' ')))];
  const scored = documents.map(doc => {
    const text = doc.text.toLowerCase(), title = doc.title.toLowerCase();
    const score = current.reduce((n,w) => n + (title.includes(w) ? 6 : 0) + (text.includes(w) ? 3 : 0),0) + prior.reduce((n,w) => n + (text.includes(w) ? 1 : 0),0);
    return {doc,score};
  }).sort((a,b) => b.score-a.score);
  const picked = []; const perPage = new Map();
  for(const {doc,score} of scored) {
    if(score < 1 || (perPage.get(doc.path) ?? 0) >= 2) continue;
    picked.push(doc);perPage.set(doc.path,(perPage.get(doc.path) ?? 0)+1);
    if(picked.length === 5) break;
  }
  return [...topics.map(t=>({id:`topic:${t.id}`,path:t.href,title:t.label,text:t.answer})),...picked];
}
export function sourcesFor(ids, passages) {
  const sources=[];
  for(const id of ids) {
    const doc=passages.find(d=>d.id===id);
    if(!doc || sources.some(s=>s.href===doc.path))continue;
    sources.push({label:doc.title,href:doc.path});
  }
  return sources.slice(0,3);
}
export function safeAnswer(answer) {
  if(typeof answer!=='string'||!answer.trim()||answer.length>1800)return false;
  // Treatment estimates are personal. The only published numeric fee supported here is $199.
  if((answer.match(/\$\s*[\d,.]+/g)??[]).some(price=>Number(price.replace(/[^\d.]/g,''))!==199))return false;
  if(/https?:\/\/|www\.|\bensur(?:e|es|ing)\b|guaranteed success|zero risk|pain.free guarantee|you (are|will be) (a |an )?(good |ideal )?candidate|take \d+|stop taking|change your dose/i.test(answer))return false;
  return true;
}
