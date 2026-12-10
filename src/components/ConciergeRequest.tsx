import {useState} from 'react';
import type {FormEvent} from 'react';
import {offices} from '../data/offices';
import type {OfficeId} from '../data/offices';
export default function ConciergeRequest({office,onOffice,onBack}:{office:OfficeId;onOffice:(id:OfficeId)=>void;onBack:()=>void}){
 const preview=!['northstarimplants.com','www.northstarimplants.com'].includes(window.location.hostname);
 const [busy,setBusy]=useState(false),[sent,setSent]=useState(false),[error,setError]=useState('');
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();if(busy)return;const form=event.currentTarget;
  if(!form.reportValidity())return;
  const data=new FormData(form);data.set('source','NorthStar Patient Concierge');data.set('office',offices.find(o=>o.id===office)?.name??office);data.set('_subject','NorthStar concierge: consultation or callback request');
  if(preview){setSent(true);form.reset();return;}
  setBusy(true);setError('');
  try{const response=await fetch('https://formspree.io/f/xbdpbdkj',{method:'POST',headers:{Accept:'application/json'},body:data});
   const result=await response.json();if(!response.ok||result.ok!==true)throw Error();setSent(true);form.reset();
  }catch{setError('Your request could not be confirmed as received. Please try again or call 631-315-1400.');}finally{setBusy(false);}
 }
 return <div className="ns-concierge-request"><button type="button" className="ns-text-button" onClick={onBack}>← Back to our conversation</button>
 {sent?<div role="status" className="ns-request-success"><h3>{preview?'Preview completed — nothing was sent.':'Request received.'}</h3><p>{preview?'This demonstration did not send your details to the office. On the live website, the request will use NorthStar’s existing inquiry service.':'Thank you.'}</p>{!preview&&<p>NorthStar’s team will contact you to discuss scheduling. An appointment is confirmed only when our team confirms it with you.</p>}<a href="tel:6313151400">Call 631-315-1400</a></div>:<><h3>Let’s arrange your next step.</h3><p>Send a consultation or callback request to NorthStar’s team. Please keep medical details out of this form.</p>
 <form onSubmit={submit}>
  <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>
  <label>Email <span>(optional)</span><input name="email" type="email" autoComplete="email" maxLength={150}/></label>
  <label>Phone<input name="phone" type="tel" autoComplete="tel" required maxLength={30} pattern="[+0-9() .-]{7,30}"/></label>
  <label>Preferred office<select name="preferredOffice" value={office} onChange={e=>onOffice(e.target.value as OfficeId)}>{offices.filter(o=>!o.comingSoon).map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
  <label>Request type<select name="requestType"><option>Consultation request</option><option>Please call me back</option></select></label>
  <label>Best time to reach you <span>(optional)</span><select name="contactTime"><option>No preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
  <label className="ns-form-consent"><input name="contactConsent" type="checkbox" value="Agreed to contact about this request" required/> I agree that NorthStar may contact me by phone or email about this request.</label>
  <p className="ns-request-privacy">Contact details go through NorthStar’s existing website inquiry service, Formspree, separately from the AI chat. They are not sent to OpenAI. <a href="/patient-forms/hipaa/">Privacy information</a>.</p>
  <button className="ns-primary-button" type="submit" disabled={busy}>{busy?'Sending your request…':'Send my request'}</button>
  {error&&<p role="alert">{error}</p>}
 </form><p className="ns-request-note">No appointment time is reserved by this form. For urgent dental concerns, call 631-315-1400. This form is not monitored for emergencies.</p></>}
 </div>;
}
