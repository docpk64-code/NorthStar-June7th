import { createServer } from 'node:http';
import { CONSENT_VERSION, MAX_BODY, SAMPLE_IMAGE, TREATMENTS, createLimiter, editSmile, generationEnabledFor, isAllowedOrigin, testEnabled, validateInput } from './core.mjs';

const allowGenerate = createLimiter({ limit: 2, windowMs: 180_000, dailyCap: Number(process.env.SMILE_DAILY_CAP || 150) });
const allowVerify = createLimiter({ limit: 6, windowMs: 180_000, dailyCap: 30 });

function send(res, status, body, origin) {
  const headers = {
    'Content-Type': 'application/json', 'Cache-Control': 'no-store, private', 'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer', Vary: 'Origin',
  };
  if (isAllowedOrigin(origin)) headers['Access-Control-Allow-Origin'] = origin;
  res.writeHead(status, headers);
  res.end(JSON.stringify(body));
}

function readJSON(req, maxBytes) {
  return new Promise((resolve, reject) => {
    if (Number(req.headers['content-length']) > maxBytes) return reject(new Error('size'));
    const chunks = []; let length = 0;
    req.on('data', chunk => {
      length += chunk.length;
      if (length > maxBytes) { req.destroy(); reject(new Error('size')); } else chunks.push(chunk);
    });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch { reject(new Error('json')); } });
    req.on('error', () => reject(new Error('json')));
  });
}

const clientKey = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();

export const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  const path = new URL(req.url, 'http://x').pathname;

  if (req.method === 'OPTIONS') {
    if (!isAllowedOrigin(origin)) { res.writeHead(403); return res.end(); }
    res.writeHead(204, { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600', Vary: 'Origin' });
    return res.end();
  }

  if (path === '/smile-status') {
    if (req.method !== 'GET') return send(res, 405, { error: 'Method not allowed.' }, origin);
    return send(res, 200, { enabled: generationEnabledFor(origin), consentVersion: CONSENT_VERSION }, origin);
  }

  if (path === '/smile-generate' || path === '/smile-verify') {
    if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' }, origin);
    if (!isAllowedOrigin(origin)) return send(res, 403, { error: 'Please use Smile Preview on the NorthStar website.' }, origin);
    if (!String(req.headers['content-type'] || '').startsWith('application/json')) return send(res, 415, { error: 'Unsupported request format.' }, origin);
    const verify = path === '/smile-verify';
    if (verify ? !testEnabled() : !generationEnabledFor(origin)) return send(res, 503, { error: verify ? 'The sample-image test is currently disabled.' : 'Personalized smile previews are not yet available.' }, origin);
    if (!(verify ? allowVerify : allowGenerate)(clientKey(req))) return send(res, 429, { error: 'Please wait a few minutes before creating another preview.' }, origin);

    let input;
    try { input = await readJSON(req, verify ? 512 : MAX_BODY); }
    catch (e) { return send(res, e.message === 'size' ? 413 : 400, { error: e.message === 'size' ? 'This photo is too large.' : 'The photo request could not be read.' }, origin); }

    let job;
    if (verify) {
      // Sample-only diagnostic: accepts a treatment name only; always uses the public fictional image.
      if (!input || Object.keys(input).some(k => k !== 'treatment') || !TREATMENTS.includes(input.treatment)) return send(res, 400, { error: 'Choose a test treatment. Uploads are not accepted.' }, origin);
      job = { image: SAMPLE_IMAGE, treatment: input.treatment };
    } else {
      const invalid = validateInput(input);
      if (invalid) return send(res, 400, { error: invalid }, origin);
      job = { image: input.image, treatment: input.treatment };
    }

    const aborter = new AbortController();
    res.on('close', () => { if (!res.writableEnded) aborter.abort(); });
    const { status, body } = await editSmile(job, { signal: aborter.signal, includeDetail: verify });
    if (!res.writableEnded && !res.destroyed) send(res, status, body, origin);
    return;
  }

  if (path === '/' || path === '/healthz') return send(res, 200, { ok: true }, origin);
  return send(res, 404, { error: 'Not found.' }, origin);
});

if (process.env.NODE_ENV !== 'test') {
  const port = Number(process.env.PORT || 8080);
  server.listen(port, () => console.log(`smile-api listening on ${port}`));
}
