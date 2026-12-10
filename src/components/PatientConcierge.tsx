import { lazy, Suspense, useRef, useState } from 'react';
import './patientConcierge.css';
const ConciergePanel = lazy(() => import('./PatientConciergePanel'));

export default function PatientConcierge() {
  const [open, setOpen] = useState(() => new URLSearchParams(window.location.search).get('concierge') === '1');
  const launcher = useRef<HTMLButtonElement>(null);
  function close() { setOpen(false); launcher.current?.focus(); }
  return <div className="ns-concierge" translate="no">
    {open && <Suspense fallback={<div className="ns-concierge-loading" role="status">Opening your concierge…</div>}><ConciergePanel onClose={close} /></Suspense>}
    <button ref={launcher} className="ns-concierge-launcher" type="button" aria-expanded={open} aria-controls={open ? 'northstar-concierge' : undefined} onClick={() => open ? close() : setOpen(true)}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2z" stroke="currentColor" strokeWidth="1.5" /></svg>
      <span>{open ? 'Close concierge' : 'Questions? Start here'}</span>
    </button>
  </div>;
}
