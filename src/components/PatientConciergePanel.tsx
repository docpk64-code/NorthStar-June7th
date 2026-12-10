import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { topics, answerFor, protectiveTopic, CONSENT_VERSION } from '../../shared/concierge.mjs';
import type { ConciergeAnswer } from '../../shared/concierge.mjs';
import { offices, officeConsultationPath } from '../data/offices';
import type { OfficeId } from '../data/offices';

function unavailableAnswer(): ConciergeAnswer { return { ...answerFor('unknown'), answer: 'AI question matching is temporarily unavailable. You can still choose any topic above for NorthStar’s information, request a consultation, or call 631-315-1400 to speak with our team.' }; }

type Message = { question: string; response: ConciergeAnswer; mode: string };
export default function PatientConciergePanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [office, setOffice] = useState<OfficeId>('commack');
  const closeButton = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const controller = useRef<AbortController | null>(null);
  const requestVersion = useRef(0);
  useEffect(() => { closeButton.current?.focus(); return () => { requestVersion.current++; controller.current?.abort(); }; }, []);
  useEffect(() => { if (messages.length || busy) end.current?.scrollIntoView({ block: 'nearest', behavior: 'auto' }); }, [messages, busy]);
  function add(questionText: string, response: ConciergeAnswer, mode = 'guided') {
    setMessages(prev => [...prev.slice(-11), { question: questionText, response, mode }]);
  }
  function clear() { requestVersion.current++; controller.current?.abort(); setBusy(false); setMessages([]); setQuestion(''); setConsent(false); }
  async function ask(event: FormEvent) {
    event.preventDefault(); const text = question.trim(); if (!text || !consent || busy) return;
    setQuestion(''); const protectedId = protectiveTopic(text);
    if (protectedId) { add('A question for the clinical team', answerFor(protectedId)); return; }
    const version = ++requestVersion.current; controller.current = new AbortController();
    const timer = window.setTimeout(() => controller.current?.abort(), 15_000); setBusy(true);
    try {
      const response = await fetch('/api/concierge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: text, consent: true, consentVersion: CONSENT_VERSION }), signal: controller.current.signal });
      const data = response.ok ? await response.json() : { id: 'unknown', mode: 'unavailable' };
      if (version === requestVersion.current) add(text, data.mode === 'unavailable' ? unavailableAnswer() : answerFor(data.id), typeof data.mode === 'string' ? data.mode : 'unavailable');
    } catch { if (version === requestVersion.current) add(text, unavailableAnswer(), 'unavailable'); }
    finally { window.clearTimeout(timer); if (version === requestVersion.current) setBusy(false); }
  }
  const selectedOffice = offices.find(o => o.id === office)!;
  return <section id="northstar-concierge" className="ns-concierge-panel" role="dialog" aria-label="NorthStar Patient Concierge" onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } }}>
    <header className="ns-concierge-header">
      <div><p>NORTHSTAR</p><h2>Patient Concierge</h2><span>A little guidance. A clear next step.</span></div>
      <button type="button" ref={closeButton} onClick={onClose} aria-label="Close patient concierge">×</button>
    </header>
    <div className="ns-concierge-body">
      <div className="ns-concierge-welcome"><h3>What would you like to explore?</h3><p>Choose a topic for NorthStar’s information, or use AI to find an answer to a general question.</p></div>
      <div className="ns-concierge-topics" aria-label="Explore a topic">{topics.map(topic => <button type="button" disabled={busy} key={topic.id} onClick={() => add(topic.label, topic)}>{topic.label}<span aria-hidden="true">↗</span></button>)}</div>
      <div className="ns-concierge-log" role="log" aria-label="Concierge conversation" aria-live="polite" aria-relevant="additions">
        {messages.map((message, index) => <div key={index} className="ns-concierge-turn">
          <p className="ns-concierge-question">{message.question}</p>
          <div className="ns-concierge-answer"><p className="ns-concierge-answer-label">{message.mode === 'ai' ? 'AI matched · NorthStar information' : message.mode === 'unavailable' ? 'AI unavailable · our team can help' : 'NorthStar information'}</p><p>{message.response.answer}</p><a href={message.response.href}>{message.response.link} →</a></div>
        </div>)}
        {busy && <p role="status" className="ns-concierge-thinking">Finding the right NorthStar information…</p>}
        <div ref={end} />
      </div>
    </div>
    <div className="ns-concierge-controls">
      <details className="ns-concierge-ai"><summary>Ask a general question with AI</summary>
        <p id="ns-concierge-privacy">Your question is sent to OpenAI to match it to NorthStar’s prepared answers. Please do not enter names, contact details, symptoms, medical history, or other private information. This is general information, not clinical advice. <a href="/patient-forms/hipaa/">Privacy information</a>.</p>
        <form onSubmit={ask}>
          <label className="ns-concierge-consent"><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} /> I agree to send my general question to OpenAI.</label>
          <label htmlFor="ns-concierge-question">Your general question</label>
          <div className="ns-concierge-input"><input id="ns-concierge-question" type="text" autoComplete="off" maxLength={400} placeholder="How does the prototype process work?" disabled={!consent || busy} value={question} onChange={event => setQuestion(event.target.value)} aria-describedby="ns-concierge-privacy" /><button type="submit" disabled={!consent || busy || !question.trim()}>Ask</button></div>
        </form>
      </details>
      <div className="ns-concierge-office"><label htmlFor="ns-concierge-office">Your preferred office</label><select id="ns-concierge-office" value={office} onChange={event => setOffice(event.target.value as OfficeId)}>{offices.filter(o => !o.comingSoon).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select><p>{selectedOffice.street}, {selectedOffice.city}, NY {selectedOffice.zip}</p><a href="/locations/brooklyn/">Brooklyn opens January 4, 2027 ↗</a></div>
      <div className="ns-concierge-actions"><a href={officeConsultationPath(office)}>Request a consultation</a><a href="tel:6313151400">Call 631-315-1400</a></div>
      <div className="ns-concierge-footnote"><span>Requests need team confirmation. Not an emergency service.</span><button type="button" onClick={clear}>Clear chat</button></div>
    </div>
  </section>;
}
