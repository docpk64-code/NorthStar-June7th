import { homeFaqs } from '../data/faqs';
import './homeFaq.css';

export default function HomeFaq() {
  return (
    <section className="pp-section ns-home-faq" id="faq" aria-labelledby="home-faq-title">
      <div className="pp-shell">
        <p className="pp-eyebrow">Questions patients ask first</p>
        <h2 id="home-faq-title">Frequently asked questions</h2>
        <div className="ns-home-faq-list">
          {homeFaqs.map(f => (
            <details className="ns-home-faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
