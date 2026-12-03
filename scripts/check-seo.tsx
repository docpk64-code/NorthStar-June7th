import { registerHooks } from 'node:module';
registerHooks({ load(url, context, nextLoad) { if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true }; return nextLoad(url, context); } });
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import React, { act } from 'react';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', {
  url: 'https://northstarimplants.com/', pretendToBeVisual: true,
});
const { window } = dom;
Object.assign(globalThis, { window, document: window.document, HTMLElement: window.HTMLElement,
  PopStateEvent: window.PopStateEvent, requestAnimationFrame: window.requestAnimationFrame.bind(window),
  cancelAnimationFrame: window.cancelAnimationFrame.bind(window), React, IS_REACT_ACT_ENVIRONMENT: true });
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
globalThis.IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} } as any;
window.scrollTo = () => {};
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) as any;
const { createRoot } = await import('react-dom/client');
const { default: Root, navigate } = await import('../src/Root');
const root = createRoot(document.getElementById('root')!);
const { articles, articlePath } = await import('../src/data/education');
const routes = [...readFileSync('src/Root.tsx', 'utf8').matchAll(/^  '([^']+)':/gm)].map(m => m[1]).concat(articles.map(a => articlePath(a.slug).replace(/\/$/, '')));
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const redirects = readFileSync('public/_redirects', 'utf8');
const pathFor = (route: string) => route === '/' ? '/' : route + '/';
async function settle() {
  for (let i = 0; i < 30; i++) {
    await act(async () => { await new Promise(r => setTimeout(r, 10)); });
    if (document.querySelector('h1')) return;
  }
  throw new Error('Page did not render');
}
for (const route of routes) {
  for (const path of new Set([route, pathFor(route)])) {
    await act(async () => {
      window.history.replaceState({}, '', path);
      root.render(<Root key={path} />);
    });
    await settle();
    if (route === '/education' || route.startsWith('/education/')) {
      const article = articles.find(a => articlePath(a.slug).replace(/\/$/, '') === route);
      const draftOnly = article ? article.status !== 'published' : articles.every(a => a.status !== 'published');
      assert.equal(document.querySelector('meta[name="robots"]')?.getAttribute('content'), draftOnly ? 'noindex, follow' : 'index, follow');
      assert.equal(document.querySelectorAll('link[rel="canonical"]').length, draftOnly ? 0 : 1);
      assert.equal(document.querySelectorAll('#schema-education').length, article?.status === 'published' ? 1 : 0);
      if (draftOnly) assert(document.querySelector('.edu-review'));
      if (route === '/education') assert.equal(document.querySelectorAll('.edu-card').length, articles.length);
      else {assert.equal(document.querySelectorAll('.edu-article').length, 1); assert(document.querySelector('.edu-sources a'));}
      continue;
    }
    if (route === '/smile-preview') {
      assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 0, path);
      assert.equal(document.querySelector('meta[name="robots"]')?.getAttribute('content'), 'noindex, follow', path);
      assert.equal(document.querySelectorAll('input[name="treatment"]').length, 3);
      assert(document.querySelector<HTMLButtonElement>('.smile-generate')?.disabled);
      continue;
    }
    assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1, path);
    assert.equal(document.querySelector('link[rel="canonical"]')?.getAttribute('href'), 'https://northstarimplants.com' + pathFor(route), path);
    assert.equal(document.querySelector('meta[name="robots"]')?.getAttribute('content'), 'index, follow', path);
    assert.equal(document.querySelectorAll('#schema-northstar').length, 1);
    assert(!document.querySelector('#schema-northstar')!.textContent!.includes('[EDIT'));
    if (route.startsWith('/locations/')) {
      const id = route.split('/').pop();
      const graph = JSON.parse(document.querySelector('#schema-northstar')!.textContent!)['@graph'];
      const dentists = graph.filter((item: any) => item['@type'] === 'Dentist');
      assert.equal(dentists.length, id === 'brooklyn' ? 0 : 1, path);
      if (id !== 'brooklyn') {
        assert.equal(dentists[0].url, 'https://northstarimplants.com' + pathFor(route));
        assert.equal(dentists[0].openingHoursSpecification[0].closes, '20:00');
      } else {
        assert(document.querySelector('main')!.textContent!.includes('not yet open'));
        assert(document.querySelector('main')!.textContent!.includes('January 4, 2027'));
        assert(!document.querySelector('main')!.textContent!.includes('Monday–Saturday: 9am–8pm'));
      }
      assert.equal(document.querySelectorAll('iframe[title^="Map of NorthStar"]').length, 1);
      assert.equal(document.querySelectorAll('nav[aria-label="Other offices"] a').length, 3);
    }
    assert(!document.body.textContent?.includes('[EDIT:'), path);
    assert(!document.querySelector('a[href="/testimonials/"], a[href="/procedure/technology/"]'), path);
    if (route === '/dental-implants' || route === '/full-arch') {
      assert(document.querySelector('a[href="/procedure/restorative-coordination/"]'));
      assert(document.querySelector('.implant-start a[href="/implant-cost-financing/"]'));
      assert.deepEqual(
        [...document.querySelectorAll('.implant-office-links a')].map(link => link.getAttribute('href')),
        ['briarwood', 'manhattan', 'commack'].map(id => `/contact/?office=${id}#consultation`),
      );
    }
    if (route === '/about') {
      assert(!document.querySelector('.page-card[href="/patient-information/"]'));
    }
    if (route === '/procedures') {
      for (const treatment of ['dental-implants', 'full-arch', 'wisdom-teeth', 'sedation']) {
        assert(document.querySelector(`.ns-illustrated-treatment-card[href="/${treatment}/"]`));
      }
    }
    if (route !== '/') assert(!document.querySelector('h1')!.textContent!.includes('Welcome To'), path);
    if (route === '/') {
      assert.equal(document.querySelectorAll('a.care-card-link[href]').length, 6);
      assert(document.querySelector('a.care-card-link[href="/procedures/"]'));
      for (const href of ['/dental-implants/', '/full-arch/']) {
        assert(document.querySelector(`#pp-navigation a[href="${href}"]`));
      }
      for (const href of ['#contact', '/implant-treatment-examples/#before-after']) {
        assert(document.querySelector(`.nb-actions a[href="${href}"]`));
      }
      for (const href of ['/implant-cost-financing/#first-implant-visit', '/full-arch/#temporary-teeth', '/sedation/#treatment-comfort']) {
        assert(document.querySelector(`.nb-implant-questions a[href="${href}"]`));
      }
      for (const treatment of ['dental-implants', 'full-arch', 'wisdom-teeth', 'sedation', 'testimonials']) {
        assert(!document.querySelector(`a.care-card-link[href="/${treatment}/"]`));
      }
      assert.equal(document.querySelectorAll('.nj-direction').length, 6);
      assert(document.querySelector('.pp-contactbar')!.textContent!.includes('Brooklyn'));
      assert(document.querySelector('aside[aria-label="Brooklyn office coming soon"]')!.textContent!.includes('January 4, 2027'));
      assert.equal(document.querySelectorAll('.signature-grid .feature-card').length, 2);
      assert.equal(document.querySelectorAll('h1').length, 1);
      assert.equal(document.querySelector('h1')!.textContent, 'Smile with Confidence and Eat Comfortably.');
      assert(document.querySelector('img[src^="/assets/homepage/northstar-celestial-logo-"][fetchpriority="high"]'));
      const destinations = ['/about/', '/procedures/', '/sedation/', '/technology/', '/contact/', '/facial-esthetics/'];
      for (let i = 0; i < destinations.length; i++) {
        await act(async () => (document.querySelectorAll('.nj-direction')[i] as HTMLButtonElement).click());
        assert.equal(document.querySelectorAll('.nj-direction[aria-pressed="true"]').length, 1);
        assert.equal(document.querySelector('#nj-detail .pp-button')!.getAttribute('href'), destinations[i]);
      }

    }
  }
  assert.equal(sitemap.includes('https://northstarimplants.com' + pathFor(route) + '</loc>'), route === '/education' ? articles.some(a => a.status === 'published') : route.startsWith('/education/') ? articles.some(a => a.status === 'published' && articlePath(a.slug) === pathFor(route)) : route !== '/smile-preview', route);
  assert(!redirects.includes('301!'), 'Slash-only forced redirects can loop on Netlify');
}
await act(async () => navigate('/education/'));
await settle();
await act(async () => (document.querySelector('.edu-filters button:last-child') as HTMLButtonElement).click());
assert.equal(document.querySelectorAll('.edu-card').length, 1);
const { Simulate } = await import('react-dom/test-utils');
await act(async () => Simulate.change(document.querySelector('.edu-search input')!, { target: { value: 'no matching phrase xyz' } } as any));
assert.equal(document.querySelectorAll('.edu-card').length, 0);
assert(document.querySelector('.edu-empty'));
await act(async () => (document.querySelector('.edu-empty button') as HTMLButtonElement).click());
assert.equal(document.querySelectorAll('.edu-card').length, articles.length);
const originalArticle = articles[0];
const draft = {...originalArticle, status: 'published', publishedAt: '2026-11-27', reviewedBy: undefined, reviewedAt: undefined};
articles[0] = draft;
await act(async () => navigate(articlePath(draft.slug)));
await settle();
assert.equal(document.querySelector('meta[name="robots"]')?.getAttribute('content'), 'index, follow');
const articleGraph = JSON.parse(document.querySelector('#schema-education')!.textContent!)['@graph'];
assert.equal(articleGraph[0]['@type'], 'Article');
assert.equal(articleGraph[0].author['@type'], 'Organization');
assert.equal(articleGraph[0].datePublished, '2026-11-27');
assert(!document.body.textContent?.includes('Clinically reviewed by'));
articles[0] = originalArticle;
await act(async () => navigate('/education/unknown-article/'));
await settle();
assert.equal(document.querySelector('h1')!.textContent, 'Page not found');
assert.equal(document.querySelectorAll('#schema-education').length, 0);
await act(async () => navigate('/dental-implants'));
await settle();
assert.equal(window.location.pathname, '/dental-implants/');
assert.equal(document.querySelector('h1')!.textContent, 'Dental Implants');
await act(async () => document.querySelector<HTMLAnchorElement>('.page-nav-links a[href="/full-arch/"]')!.click());
await settle();
assert.equal(document.querySelector('h1')!.textContent, 'Full-Arch Dental Implants');
for (const [office, selected] of [
  ['briarwood', 'Briarwood, Queens'],
  ['manhattan', 'Manhattan'],
  ['commack', 'Commack, Long Island'],
  ['brooklyn', ''],
]) {
  await act(async () => {
    window.history.replaceState({}, '', `/contact/?office=${office}#consultation`);
    root.render(<Root key={office} />);
  });
  await settle();
  assert.equal(document.querySelector<HTMLSelectElement>('select[name="location"]')?.value, selected);
  assert.equal(document.querySelector('link[rel="canonical"]')?.getAttribute('href'), 'https://northstarimplants.com/contact/');
}
assert(!sitemap.includes('/testimonials/') && !sitemap.includes('/procedure/technology/'));
assert(redirects.includes('/procedure/technology/  /technology/  301'));
await act(async () => navigate('/this-page-does-not-exist'));
await settle();
assert.equal(document.querySelector('h1')!.textContent, 'Page not found');
assert.equal(document.querySelector('meta[name="robots"]')?.getAttribute('content'), 'noindex, follow');
assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 0);
assert(redirects.includes('/*  /404.html  404'));
await act(async () => root.unmount());
dom.window.close();
console.log(`PASS: ${routes.length} routes, slash variants, canonical tags, schema, crawlable links, client navigation, sitemap, and not-found state.`);
