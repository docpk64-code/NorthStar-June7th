import test from 'node:test';
import assert from 'node:assert/strict';
import { concierge } from '../netlify/server/concierge-core.mjs';
import { retrieve, sourcesFor, safeAnswer, documents } from '../netlify/server/concierge-knowledge.mjs';
import { answerFor, CONSENT_VERSION, protectiveTopic } from '../shared/concierge.mjs';
const origin = 'https://deploy-preview-38--coruscating-cranachan-7269c6.netlify.app';
function request(question = 'How much is the first visit?', changes = {}) {
  return new Request(`${origin}/api/concierge`, { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify({ question, consent: true, consentVersion: CONSENT_VERSION, ...changes }) });
}
const env = { OPENAI_API_KEY: 'test-only-not-a-real-credential' };
const output = id => new Response(JSON.stringify({ output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify({ id, answer:answerFor(id).answer, sourceIds:[`topic:${id}`], followUp:'none' }) }] }] }));
test('generates grounded replies with validated sources and response storage disabled', async () => {
  let calls = 0;
  const response = await concierge(request(), { env, fetcher: async (url, options) => {
    calls++; assert.equal(url, 'https://api.openai.com/v1/responses');
    const body = JSON.parse(options.body); assert.equal(body.store, false); assert.equal(JSON.parse(body.input).question, 'How much is the first visit?');
    assert.equal(body.text.format.strict, true); assert.equal(body.max_output_tokens, 650);
    return output('consultation');
  } });
  const reply=await response.json();assert.equal(reply.id,'consultation');assert.equal(reply.mode,'ai');assert.equal(reply.answer,answerFor('consultation').answer);assert.deepEqual(reply.sources,[{label:'Consultation & cost',href:'/implant-cost-financing/'}]); assert.equal(calls, 1); assert.match(response.headers.get('cache-control'), /no-store/);
});
test('blocks foreign origins and missing or obsolete consent without calling AI', async () => {
  let calls = 0; const deps = { env, fetcher: () => { calls++; throw Error(); } };
  const bad = new Request('https://northstarimplants.com/api/concierge', { method: 'POST', headers: { origin: 'https://example.com', 'content-type': 'application/json' }, body: '{}' });
  assert.equal((await concierge(bad, deps)).status, 403);
  assert.equal((await concierge(request('hello', { consent: false }), deps)).status, 400);
  assert.equal((await concierge(request('hello', { consentVersion: 'old' }), deps)).status, 400); assert.equal(calls, 0);
});
test('rejects large or malformed questions and non-JSON requests', async () => {
  assert.equal((await concierge(request('x'.repeat(401)), { env })).status, 400);
  assert.equal((await concierge(request(''), { env })).status, 400);
  assert.equal((await concierge(new Request(`${origin}/api/concierge`, { method: 'POST', headers: { origin, 'content-type': 'text/plain' }, body: '{}' }), { env })).status, 415);
});
test('known private information and urgent symptoms do not reach the AI provider', async () => {
  let calls = 0; const deps = { env, fetcher: () => { calls++; throw Error(); } };
  for (const question of ['My name is Jane Smith', 'Email me at test@example.com', 'I take warfarin', 'My implant hurts', 'Call 631-315-1400']) {
    assert.equal((await (await concierge(request(question), deps)).json()).id, 'personal');
  }
  assert.equal((await (await concierge(request('I have trouble breathing'), deps)).json()).id, 'urgent'); assert.equal(calls, 0);
});
test('missing key and disabled AI preserve the guided assistant without upstream calls', async () => {
  let calls = 0;
  for (const settings of [{}, { ...env, CONCIERGE_AI_ENABLED: 'false' }]) {
    assert.equal((await (await concierge(request(), { env: settings, fetcher: () => { calls++; } })).json()).mode, 'unavailable');
  } assert.equal(calls, 0);
});
test('unknown model identifiers, refusal, and upstream failures return a safe fallback', async () => {
  for (const fetcher of [async () => output('invent-a-price'), async () => new Response('{}'), async () => new Response('private-account-error', { status: 401 }), async () => { throw Error('private-upstream-error'); }]) {
    const fallback = await (await concierge(request(), { env, fetcher })).json(); assert.equal(fallback.id, 'unknown'); assert.equal(fallback.mode, 'unavailable');
  }
  assert.equal(answerFor('constructor').id, 'unknown');
});
test('reviewed answers keep fees, prototyping, and scheduling boundaries', () => {
  assert.match(answerFor('consultation').answer, /\$199 total/);
  assert.match(answerFor('fullarch').answer, /not possible in every case/);
  assert.match(answerFor('booking').answer, /does not reserve a time/);
  assert.match(answerFor('locations').answer, /January 4, 2027/);
  assert.equal(protectiveTopic('How do you plan a prototype?'), null);
});

test('supports legacy setup names but retries only an authentication rejection', async () => {
  let calls = 0;
  const settings = { OPENAI_API_KEY: 'test-primary', NorthStar_preview2: 'test-legacy' };
  const response = await concierge(request(), { env: settings, fetcher: async (_url, options) => {
    calls++; assert.equal(options.headers.Authorization, calls === 1 ? 'Bearer test-primary' : 'Bearer test-legacy');
    return calls === 1 ? new Response('{}', { status: 401 }) : output('consultation');
  } });
  assert.equal((await response.json()).mode, 'ai'); assert.equal(calls, 2);
  calls = 0;
  await concierge(request(), { env: settings, fetcher: async () => { calls++; return new Response('{}', { status: 429 }); } });
  assert.equal(calls, 1);
});

test('retrieves public source passages and excludes private intake or draft pages',()=>{
 assert(documents.length>30);
 assert(documents.every(d=>!d.path.startsWith('/patient-forms/')&&!d.path.startsWith('/contact/')));
 const sources=retrieve('severe bone loss zygomatic pterygoid');
 assert(sources.some(d=>d.path==='/specialized/cant-get-implants/'&&d.id.startsWith('/')));
 assert.deepEqual(sourcesFor(['invented','javascript:alert(1)'],sources),[]);
});
test('conversation context is bounded and recognized private details are removed',async()=>{
 let body;
 await concierge(request('And how much does that cost?',{context:[{question:'Old question'},{question:'Older question'},{question:'My name is Jane'},{question:'Tell me about prototyping'},{question:'Full arch teeth'}]}),{env,fetcher:async(_url,options)=>{body=JSON.parse(options.body);return output('consultation');}});
 const sent=JSON.parse(body.input);assert(sent.earlierVisitorQuestions.length<=4);assert(!JSON.stringify(sent).includes('My name is Jane'));assert(sent.earlierVisitorQuestions.some(c=>c.question==='Tell me about prototyping'));
});
test('rejects invented source links, unapproved prices, guarantees and raw model URLs',async()=>{
 for(const overrides of [{sourceIds:['https://attacker.example']},{answer:'The consultation is $49.'},{answer:'Visit https://attacker.example for treatment.'},{answer:'You are an ideal candidate.'}]){
  const data={id:'consultation',answer:answerFor('consultation').answer,sourceIds:['topic:consultation'],followUp:'none',...overrides};
  const fetcher=async()=>new Response(JSON.stringify({output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(data)}]}]}));
  const reply=await(await concierge(request(),{env,fetcher})).json();assert.equal(reply.id,'unknown');assert.equal(reply.mode,'guided');
 }
 assert.equal(safeAnswer('The consultation and CBCT are $199 total.'),true);
 assert.equal(safeAnswer('Guaranteed success with zero risk.'),false);
});
test('clinical and emergency model outputs use reviewed fixed text instead of model advice',async()=>{
 for(const id of ['personal','urgent']){
  const reply=await(await concierge(request('Please advise about a specific treatment'),{env,fetcher:async()=>output(id)})).json();
  assert.deepEqual(reply,{id,mode:'guided'});
 }
});
