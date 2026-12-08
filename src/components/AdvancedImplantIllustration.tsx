import './AdvancedImplantIllustration.css';

const illustrations = {
  zygomatic: { title: 'Support from the cheekbone', caption: 'A longer implant reaches the cheekbone when the upper jaw has too little bone for a conventional implant.' },
  pterygoid: { title: 'Support behind the upper jaw', caption: 'An angled implant reaches dense bone behind the back of the upper jaw.' },
  transnasal: { title: 'Support beside the nose', caption: 'An implant reaches supporting bone near the nasal region when the front of the upper jaw is severely reduced.' },
  transsinus: { title: 'Support across the sinus region', caption: 'An angled implant may cross the sinus region to reach supporting bone near the nasal wall. The route and need for grafting depend on anatomy.' },
  subperiosteal: { title: 'A framework fitted to the jaw', caption: 'A custom metal framework rests on the bone beneath the gums. Posts connect the framework to replacement teeth.' },
  transmandibular: { title: 'Support through the lower jaw', caption: 'A plate beneath the front of the lower jaw connects to posts that pass through the bone to support replacement teeth.' },
};

export default function AdvancedImplantIllustration({ technique }: { technique: keyof typeof illustrations }) {
  const illustration = illustrations[technique];
  const source = `/assets/advanced-implants/${technique}`;
  return (
    <figure className="advanced-implant-figure">
      <a href={`${source}-1536.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge illustration: ${illustration.title} (opens in a new tab)`}>
        <img src={`${source}-1536.webp`} srcSet={`${source}-768.webp 768w, ${source}-1536.webp 1536w`} sizes="(max-width: 768px) 92vw, 900px" width="1536" height="1024" loading="lazy" decoding="async" alt={`Conceptual medical illustration: ${illustration.title}. ${illustration.caption}`} />
        <span className="advanced-implant-enlarge">View larger ↗</span>
      </a>
      <figcaption>
        <strong>{illustration.title}</strong>
        <span>{illustration.caption}</span>
        <small>AI-assisted conceptual illustration. Anatomy, implant number and placement vary by patient; this is not a treatment plan.</small>
      </figcaption>
    </figure>
  );
}
