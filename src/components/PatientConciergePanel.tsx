import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { topics, answerFor, protectiveTopic, CONSENT_VERSION } from '../../shared/concierge.mjs';
import type { ConciergeAnswer } from '../../shared/concierge.mjs';
import { offices } from '../data/offices';
import type { OfficeId } from '../data/offices';
import ConciergeRequest from './ConciergeRequest';
import {Dictation,ReadReply} from './ConciergeVoice';
const mascot='/assets/concierge/northstar-polar-bear.webp';
const followUps:Record<string,{label:string;question:string}>={
 office:{label:'Choose an office',question:'Which offices can I visit and what are the hours?'},
 prototype:{label:'How does the prototype work?',question:'How does NorthStar use a prototype before making the final teeth?'},
 consultation:{label:'What happens at the first visit?',question:'What does the consultation include and what does it cost?'},
 fullarch:{label:'Explore full-arch options',question:'What should I know about full-arch implant treatment?'},
 sedation:{label:'Tell me about comfort',question:'What comfort and anesthesia options does NorthStar discuss?'},
 complex:{label:'Explore severe bone loss options',question:'What options does NorthStar evaluate for severe bone loss?'},
};
type Message={question:string;response:ConciergeAnswer;mode:string;sources?:{label:string;href:string}[];followUp?:string};
function unavailableAnswer():ConciergeAnswer{return {...answerFor('unknown'),answer:'The AI conversation is temporarily unavailable. You can still browse NorthStar’s topics, request a consultation, or call 631-315-1400. I haven’t submitted or booked anything for you.'};}
export default function PatientConciergePanel({onClose}:{onClose:()=>void}){
 const [messages,setMessages]=useState<Message[]>([]),[question,setQuestion]=useState(''),[consent,setConsent]=useState(false),[busy,setBusy]=useState(false),[office,setOffice]=useState<OfficeId>('commack'),[request,setRequest]=useState(false),[compact,setCompact]=useState(false);
 const closeButton=useRef<HTMLButtonElement>(null),end=useRef<HTMLDivElement>(null),controller=useRef<AbortController|null>(null),requestVersion=useRef(0),log=useRef<HTMLDivElement>(null);
 useEffect(()=>{closeButton.current?.focus();return()=>{requestVersion.current++;controller.current?.abort();window.speechSynthesis?.cancel();};},[]);
 useEffect(()=>{if(messages.length||busy)end.current?.scrollIntoView({block:'nearest',behavior:'auto'});},[messages,busy,request]);
 function add(message:Message){setMessages(previous=>[...previous.slice(-11),message]);}
 function clear(){requestVersion.current++;controller.current?.abort();window.speechSynthesis?.cancel();setBusy(false);setMessages([]);setQuestion('');setConsent(false);setRequest(false);}
 function pick(id:string){const topic=answerFor(id);add({question:topic.label??'Explore NorthStar',response:topic,mode:'guided',sources:[{label:topic.link,href:topic.href}]});}
 async function send(text:string){
  if(!text.trim()||!consent||busy)return;setQuestion('');const protectedId=protectiveTopic(text);
  if(protectedId){add({question:'A question for the clinical team',response:answerFor(protectedId),mode:'guided'});return;}
  const version=++requestVersion.current;const abort=new AbortController();controller.current=abort;
  const timer=window.setTimeout(()=>abort.abort(),23000);setBusy(true);
  try{
   const response=await fetch('/api/concierge',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:text,context:messages.slice(-3).map(m=>({question:m.question,answer:m.response.answer.slice(0,1200)})),consent:true,consentVersion:CONSENT_VERSION}),signal:abort.signal});
   const data=response.ok?await response.json():{id:'unknown',mode:'unavailable'};
   if(version!==requestVersion.current)return;
   const base=answerFor(data.id);
   const sources=Array.isArray(data.sources)?data.sources.filter((s:unknown):s is {label:string;href:string}=>!!s&&typeof s==='object'&&'label'in s&&'href'in s&&typeof s.label==='string'&&typeof s.href==='string'&&s.href.startsWith('/')&&!s.href.startsWith('//')).slice(0,3):undefined;
   add({question:text,response:data.mode==='unavailable'?unavailableAnswer():{...base,answer:typeof data.answer==='string'?data.answer:base.answer},mode:data.mode==='ai'?'ai':data.mode==='unavailable'?'unavailable':'guided',sources,followUp:typeof data.followUp==='string'&&Object.hasOwn(followUps,data.followUp)?data.followUp:undefined});
  }catch{if(version===requestVersion.current)add({question:text,response:unavailableAnswer(),mode:'unavailable'});}
  finally{window.clearTimeout(timer);if(version===requestVersion.current)setBusy(false);}
 }
 function ask(event:FormEvent){event.preventDefault();void send(question.trim());}
 const selectedOffice=offices.find(o=>o.id===office)!;
 return <section id="northstar-concierge" className={`ns-concierge-panel ns-concierge-advanced${compact?' ns-concierge-compact':''}`} role="dialog" aria-label="NorthStar Patient Concierge" onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();onClose();}}}>
  <header className="ns-concierge-header"><img src={mascot} alt="" width="60" height="60"/><div><p>NORTHSTAR</p><h2>Patient Concierge</h2><span>AI guide · General practice information</span></div><button type="button" ref={closeButton} onClick={onClose} aria-label="Close patient concierge">×</button></header>
  <div className="ns-concierge-toolbar"><button type="button" aria-pressed={compact} onClick={()=>setCompact(v=>!v)}>{compact?'Show mascot':'Compact view'}</button><button type="button" onClick={clear}>Start over</button><a href="tel:6313151400">Call our team ↗</a></div>
  {request?<div className="ns-concierge-body"><ConciergeRequest key="request" office={office} onOffice={setOffice} onBack={()=>setRequest(false)}/></div>:<>
   <div className="ns-concierge-body" ref={log}>
    {!messages.length&&<div className="ns-concierge-welcome"><img className="ns-concierge-welcome-bear" src={mascot} alt="NorthStar’s polar bear concierge mascot" width="100" height="100"/><h3>A friendly place to start.</h3><p>I’m NorthStar’s AI guide. Ask about treatment options, our prototype process, or your first visit. I’ll help you find useful information and the right next step.</p><div className="ns-concierge-starters">{['fullarch','consultation','complex','secondopinion'].map(id=><button type="button" key={id} onClick={()=>pick(id)}>{answerFor(id).label} ↗</button>)}</div></div>}
    <div className="ns-concierge-log" role="log" aria-label="Concierge conversation" aria-live="polite" aria-relevant="additions">{messages.map((message,index)=><div key={index} className="ns-concierge-turn"><p className="ns-concierge-question">{message.question}</p><div className="ns-concierge-answer"><p className="ns-concierge-answer-label">{message.mode==='ai'?'NorthStar AI · Based on our website':message.mode==='unavailable'?'Our team can help':'NorthStar practice information'}</p><p>{message.response.answer}</p>
      <nav aria-label="Sources for this answer">{message.sources?.length?message.sources.map(source=><a key={source.href} href={source.href}>{source.label} ↗</a>):<a href={message.response.href}>{message.response.link} →</a>}</nav>
      <ReadReply text={message.response.answer}/>
      {message.followUp&&<button className="ns-followup" type="button" disabled={busy||!consent} onClick={()=>void send(followUps[message.followUp!].question)}>{followUps[message.followUp].label} →</button>}
     </div></div>)}{busy&&<p role="status" className="ns-concierge-thinking">✦ Looking through NorthStar’s information…</p>}<div ref={end}/></div>
    <details className="ns-concierge-browse"><summary>Browse all topics</summary><div className="ns-concierge-topics">{topics.map(topic=><button type="button" disabled={busy} key={topic.id} onClick={()=>pick(topic.id)}>{topic.label} ↗</button>)}</div></details>
   </div>
   <div className="ns-concierge-compose">
    {!consent&&<div className="ns-concierge-optin"><p id="ns-concierge-privacy">AI messages and recent chat context are sent to OpenAI. Please use general questions only; keep names, contact details, symptoms, and medical history out of chat. Clinical questions belong with your team.</p><label><input type="checkbox" checked={consent} onChange={event=>setConsent(event.target.checked)}/> I agree to use the AI conversation.</label></div>}
    <form onSubmit={ask}><label htmlFor="ns-concierge-question">What would you like to know?</label><div className="ns-concierge-input"><textarea id="ns-concierge-question" autoComplete="off" maxLength={400} rows={2} placeholder={consent?'Ask a question or follow up…':'Agree above to start chatting…'} disabled={!consent||busy} value={question} onChange={event=>setQuestion(event.target.value)} onKeyDown={event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();void send(question.trim());}}}/><button type="submit" disabled={!consent||busy||!question.trim()} aria-label="Send question">↑</button></div></form>
    <Dictation key={consent?'enabled':'disabled'} disabled={!consent||busy} onText={text=>setQuestion(text.slice(0,400))}/>
    {consent&&<p className="ns-ai-small">General information only. <a href="/patient-forms/hipaa/">Privacy</a> · <button type="button" onClick={()=>{controller.current?.abort();setConsent(false);}}>AI privacy settings</button></p>}
   </div>
  </>}
  <footer className="ns-concierge-footer">{!request&&<><label htmlFor="ns-concierge-office">Your preferred office</label><select id="ns-concierge-office" value={office} onChange={event=>setOffice(event.target.value as OfficeId)}>{offices.filter(o=>!o.comingSoon).map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select><p>{selectedOffice.street} · <a href="/locations/brooklyn/">Brooklyn opens Jan 4, 2027</a></p><button type="button" className="ns-primary-button" onClick={()=>setRequest(true)}>Request a consultation or callback →</button></>}<p>Not monitored for emergencies. Requests need team confirmation.</p></footer>
 </section>;
}
