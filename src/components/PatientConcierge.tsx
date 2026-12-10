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
      <img src="/assets/concierge/northstar-polar-bear.webp" alt="" width="54" height="54"/>
      <span>{open ? 'Close concierge' : 'Meet your NorthStar guide'}</span>
    </button>
  </div>;
}
