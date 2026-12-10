import { registerHooks } from 'node:module';
registerHooks({ load(url, context, nextLoad) { if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true }; return nextLoad(url, context); } });
import { readFileSync, writeFileSync } from 'node:fs';
import React, { act } from 'react';
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', { url:'https://northstarimplants.com/', pretendToBeVisual:true });
const { window } = dom;
Object.assign(globalThis, {window,document:window.document,HTMLElement:window.HTMLElement,PopStateEvent:window.PopStateEvent,requestAnimationFrame:window.requestAnimationFrame.bind(window),cancelAnimationFrame:window.cancelAnimationFrame.bind(window),React,IS_REACT_ACT_ENVIRONMENT:true});
Object.defineProperty(globalThis,'navigator',{value:window.navigator,configurable:true});
globalThis.IntersectionObserver=class {observe(){}disconnect(){}unobserve(){}} as any;
window.scrollTo=()=>{};
window.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}}) as any;
const {createRoot}=await import('react-dom/client');
const {default:Root}=await import('../src/Root');
const {articles}=await import('../src/data/education');
// Discover public routes so newly added service pages are indexed at the next build.
// Retired/redirected pages and private request/intake routes are intentionally excluded.
const excluded=new Set(['/','/contact','/smile-preview','/terms','/procedure/sinus-lifts','/procedure/implant-placement','/procedure/ridge-preservation']);
const publicRoutes=[...readFileSync('src/Root.tsx','utf8').matchAll(/^  '([^']+)':/gm)].map(m=>m[1]).filter(path=>!excluded.has(path)&&!path.startsWith('/patient-forms')&&!path.startsWith('/areas/')&&path!=='/education');
const paths=[...new Set([...publicRoutes.map(path=>`${path}/`),...articles.filter(a=>a.status==='published').map(a=>`/education/${a.slug}/`)])];
const root=createRoot(document.getElementById('root')!);
const documents:{id:string;path:string;title:string;text:string}[]=[];
for (const path of paths) {
 await act(async()=>{window.history.replaceState({},'',path);root.render(<Root key={path}/>);});
 for(let i=0;i<40&&!document.querySelector('h1');i++) await act(async()=>{await new Promise(resolve=>setTimeout(resolve,10));});
 const main=document.querySelector('main');
 const title=document.querySelector('h1')?.textContent?.trim();
 if(!main||!title||title==='Page not found') throw Error(`Concierge source failed: ${path}`);
 main.querySelectorAll('form,nav,script,style,.edu-related,.education-related').forEach(el=>el.remove());
 const lines=[...main.querySelectorAll('h2,h3,p,li')].map(el=>el.textContent?.replace(/\s+/g,' ').trim()).filter(Boolean) as string[];
 let chunk='',index=0;
 for(const line of [...new Set(lines)]) {
  if(chunk.length+line.length>1600&&chunk) {documents.push({id:`${path}#${index++}`,path,title,text:chunk});chunk='';}
  chunk+=(chunk?'\n':'')+line.slice(0,1800);
 }
 if(chunk)documents.push({id:`${path}#${index}`,path,title,text:chunk});
}
await act(async()=>root.unmount());
if(documents.length<paths.length)throw Error('Incomplete concierge knowledge');
writeFileSync('shared/concierge-knowledge.json',JSON.stringify({version:1,documents},null,2)+'\n');
console.log(`Concierge knowledge refreshed: ${paths.length} approved public pages, ${documents.length} passages; unpublished articles and private forms excluded.`);
