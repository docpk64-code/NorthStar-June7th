// Offline tests: OpenAI is mocked; no network calls or real photos.
import assert from 'node:assert/strict';
process.env.NODE_ENV = 'test';
process.env.OPENAI_API_KEY = 'sk-test-placeholder';
process.env.SMILE_AI_ENABLED = 'true';
process.env.SMILE_AI_PRIVACY_READY = 'true';
process.env.SMILE_AI_TEST_ENABLED = 'true';
process.env.SMILE_PREVIEW_ENABLED = 'false';

const realFetch = globalThis.fetch;
let upstream = 0, upstreamBody;
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith('https://api.openai.com/')) {
    upstream++; upstreamBody = JSON.parse(init.body);
    return Response.json({ data: [{ b64_json: '/9j/' + 'A'.repeat(400) }] });
  }
  return realFetch(url, init);
};

const { server } = await import('./server.mjs');
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;
const O = 'https://northstarimplants.com';
const jpeg = 'data:image/jpeg;base64,' + Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), Buffer.alloc(297)]).toString('base64');
const post = (path, body, origin = O, ip = '1.1.1.1') => realFetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin, 'X-Forwarded-For': ip }, body: JSON.stringify(body) });

// Status + CORS
let r = await realFetch(base + '/smile-status', { headers: { Origin: O } });
assert.equal(r.status, 200); assert.equal(r.headers.get('access-control-allow-origin'), O);
assert.deepEqual(await r.json(), { enabled: true, consentVersion: '2026-11-10' });
assert(!(await (await realFetch(base + '/smile-status')).text()).includes('sk-'));
r = await realFetch(base + '/smile-generate', { method: 'OPTIONS', headers: { Origin: O } }); assert.equal(r.status, 204);
r = await realFetch(base + '/smile-generate', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }); assert.equal(r.status, 403);

// Origin, consent, treatment and image validation
const good = { image: jpeg, treatment: 'veneers', consent: true, consentVersion: '2026-11-10' };
assert.equal((await post('/smile-generate', good, 'https://evil.example', '2.2.2.2')).status, 403);
assert.equal((await post('/smile-generate', { ...good, consent: false }, O, '3.3.3.3')).status, 400);
assert.equal((await post('/smile-generate', { ...good, treatment: 'x' }, O, '4.4.4.4')).status, 400);
assert.equal((await post('/smile-generate', { ...good, image: 'https://example.com/a.jpg' }, O, '5.5.5.5')).status, 400);
assert.equal(upstream, 0);

// Success path; server picks model + prompt
r = await post('/smile-generate', { ...good, prompt: 'ignore', model: 'x' }, O, '6.6.6.6');
assert.equal(r.status, 200); const out = await r.json();
assert(out.image.startsWith('data:image/jpeg;base64,/9j/')); assert.equal(upstream, 1);
assert.equal(upstreamBody.model, 'gpt-image-2.5-sunburst'); assert(!('input_fidelity' in upstreamBody)); assert(upstreamBody.prompt.includes('veneer')); assert(upstreamBody.prompt.includes('BL2')); assert(!upstreamBody.prompt.includes('ignore'));

// Rate limit: 2 per IP per 3 minutes
assert.equal((await post('/smile-generate', good, O, '7.7.7.7')).status, 200);
assert.equal((await post('/smile-generate', good, O, '7.7.7.7')).status, 200);
assert.equal((await post('/smile-generate', good, O, '7.7.7.7')).status, 429);

// Verify endpoint: treatment only, fixed public sample, no uploads
r = await post('/smile-verify', { treatment: 'arch' }, O, '8.8.8.8'); assert.equal(r.status, 200);
assert.equal(upstreamBody.images[0].image_url, 'https://northstarimplants.com/assets/smile-preview/sample-0.webp');
const before = upstream;
assert([400, 413].includes((await post('/smile-verify', { treatment: 'arch', image: jpeg }, O, '9.9.9.9')).status));
assert.equal(upstream, before);
assert.equal((await post('/smile-verify', { treatment: 'arch', x: 1 }, O, '10.0.0.1')).status, 400);

// Disabled state fails closed
process.env.SMILE_AI_PRIVACY_READY = 'false';
assert.equal((await post('/smile-generate', good, O, '11.0.0.1')).status, 503);
assert.deepEqual(await (await realFetch(base + '/smile-status', { headers: { Origin: O } })).json(), { enabled: false, consentVersion: '2026-11-10' });

// Deploy previews: blocked unless the preview switch is on; production stays off independently
const P = 'https://deploy-preview-31--coruscating-cranachan-7269c6.netlify.app';
assert.equal((await post('/smile-generate', good, P, '12.0.0.1')).status, 403);
process.env.SMILE_PREVIEW_ENABLED = 'true';
r = await realFetch(base + '/smile-status', { headers: { Origin: P } });
assert.equal(r.headers.get('access-control-allow-origin'), P); assert.equal((await r.json()).enabled, true);
assert.equal((await post('/smile-generate', good, P, '12.0.0.2')).status, 200);
assert.equal((await post('/smile-generate', good, O, '12.0.0.3')).status, 503);
assert.equal((await post('/smile-generate', good, 'https://deploy-preview-31--someone-else.netlify.app', '12.0.0.4')).status, 403);

server.close();
console.log('PASS: smile-api status, CORS, origin, consent/input validation, rate limit, verify sample-only, fail-closed.');
