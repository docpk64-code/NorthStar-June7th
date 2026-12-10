import assert from 'node:assert/strict';
import React,{act} from 'react';
import {JSDOM} from 'jsdom';
const dom=new JSDOM('<div id="root"></div>',{url:'https://northstarimplants.com',pretendToBeVisual:true});
const {window}=dom;
Object.assign(globalThis,{window,document:window.document,HTMLElement:window.HTMLElement,FormData:window.FormData,React,IS_REACT_ACT_ENVIRONMENT:true});
const {createRoot}=await import('react-dom/client');
const {default:ConciergeRequest}=await import('../src/components/ConciergeRequest');
const {Dictation,ReadReply}=await import('../src/components/ConciergeVoice');
const root=createRoot(document.getElementById('root')!);
let calls:{url:string;data:FormData}[]=[];
globalThis.fetch=(async(url:string,options:any)=>{calls.push({url,data:options.body});return new Response(JSON.stringify({ok:true}),{status:200});}) as typeof fetch;
async function mount(element:React.ReactNode){await act(async()=>{root.render(element);});}
async function submit(){const form=document.querySelector('form')!;await act(async()=>{form.dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));});}
function fill(){(document.querySelector('[name=name]') as HTMLInputElement).value='Preview Test';(document.querySelector('[name=phone]') as HTMLInputElement).value='2125550100';(document.querySelector('[name=contactConsent]') as HTMLInputElement).checked=true;}
await mount(<ConciergeRequest key="production" office="manhattan" onOffice={()=>{}} onBack={()=>{}}/>);fill();await submit();
assert.equal(calls.length,1);assert.equal(calls[0].url,'https://formspree.io/f/xbdpbdkj');assert.equal(calls[0].data.get('office'),'Manhattan');assert.equal(calls[0].data.get('name'),'Preview Test');
assert(![...calls[0].data.keys()].some(k=>/chat|context|history/i.test(k)));assert(document.body.textContent?.includes('Request received.'));
dom.reconfigure({url:'https://deploy-preview-38--coruscating-cranachan-7269c6.netlify.app'});
await mount(<ConciergeRequest key="preview" office="commack" onOffice={()=>{}} onBack={()=>{}}/>);fill();await submit();assert.equal(calls.length,1);assert(document.body.textContent?.includes('Preview completed — nothing was sent.'));assert(!document.body.textContent?.includes('team will contact you')); 
let starts=0,aborts=0,instance:any;
class Recognition{onresult:any;onerror:any;onend:any;start(){starts++;}stop(){this.onend?.();}abort(){aborts++;}constructor(){instance=this;}}
Object.assign(window,{webkitSpeechRecognition:Recognition});
let transcript='';await mount(<Dictation disabled={false} onText={text=>transcript=text}/>);
const button=(text:string)=>[...document.querySelectorAll('button')].find(el=>el.textContent===text)!;
await act(async()=>button('🎙 Speak your question').click());assert.equal(starts,0);assert(document.body.textContent?.includes('may send audio to its provider'));
await act(async()=>(document.querySelector('input[type=checkbox]') as HTMLInputElement).click());await act(async()=>button('Start microphone').click());assert.equal(starts,1);
await act(async()=>instance.onresult({results:[[{transcript:'How does the prototype work?'}]]}));assert.equal(transcript,'How does the prototype work?');assert.equal(calls.length,1);
await mount(<div/>);assert.equal(aborts,1);
let spoken=0,cancelled=0;
Object.assign(window,{speechSynthesis:{getVoices:()=>[{localService:true,lang:'en-US'}],speak:()=>{spoken++;},cancel:()=>{cancelled++;}}});
Object.assign(globalThis,{SpeechSynthesisUtterance:class{voice:any;lang:any;rate:any;onend:any;onerror:any;constructor(public text:string){}}});
await mount(<ReadReply text="Your consultation and CBCT are $199 total."/>);assert.equal(spoken,0);await act(async()=>button('▶ Listen to this answer').click());assert.equal(spoken,1);
await act(async()=>root.unmount());assert(cancelled>0);
console.log('PASS: callback routing excludes chat history; preview sends nothing; voice requires consent, reviews transcript, and cleans up; audio starts only on request.');
