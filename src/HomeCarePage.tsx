import { PageLayout } from './PageLayout';
import SiteLink from './components/SiteLink';
import './styles/homeCare.css';

const routine = [
  { title: 'Brush twice a day', text: 'Use a soft toothbrush to clean all tooth surfaces and the gumline. Ask us which brush and toothpaste suit your restoration.' },
  { title: 'Clean beneath the bridge', text: 'Clean underneath daily with the floss, threader, or correctly sized interdental tool demonstrated by your NorthStar team.' },
  { title: 'Water-floss as directed', text: 'Use your recommended tip and pressure setting. Water irrigation complements brushing and cleaning beneath the bridge.' },
  { title: 'Keep your maintenance visits', text: 'Home care and professional maintenance work together. Your team will recommend a recall schedule based on your needs.' },
];

export default function HomeCarePage() {
  return (
    <PageLayout
      kicker="Care Beyond Your Appointment"
      title="Home Care for Your New Teeth"
      subtitle="Simple habits to help you care for your fixed implant-supported smile."
      description="Learn how to care for your new All-on-X teeth with NorthStar’s water-flosser demonstration, daily cleaning checklist, and personalized maintenance guidance."
      ctaLabel="Ask Your NorthStar Care Team"
      ctaHref="tel:6313151400"
    >
      <aside className="hc-healing" aria-labelledby="hc-healing-title">
        <h2 id="hc-healing-title">Still healing? Your instructions come first.</h2>
        <p>Begin this daily routine only when your NorthStar team clears you. Follow your individual surgical instructions during healing, including when to start water flossing.</p>
      </aside>
      <section className="hc-grid" aria-labelledby="hc-routine-title">
        <div>
          <p className="page-kicker">Your daily routine</p>
          <h2 id="hc-routine-title">A little care, every day.</h2>
          <p>Your bridge stays fixed in place. We’ll show you how to reach the spaces around and underneath it with the right tools for your smile.</p>
          <ol className="hc-routine">
            {routine.map((step, index) => <li key={step.title}>
              <span className="hc-number" aria-hidden="true">0{index + 1}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </li>)}
          </ol>
        </div>
        <figure className="hc-video">
          <video controls playsInline preload="none" width={576} height={1024}
            poster="/assets/home-care/northstar-all-on-x-cleaning.jpg"
            aria-label="NorthStar All-on-X water-flosser demonstration"
            aria-describedby="hc-video-description">
            <source src="/assets/home-care/northstar-all-on-x-cleaning.mp4" type="video/mp4" />
            Your browser does not support video. <a href="/assets/home-care/northstar-all-on-x-cleaning.mp4">Download the demonstration</a>.
          </video>
          <figcaption id="hc-video-description">Silent demonstration: the curved water-flosser tip follows the inside of the upper arch, then the lower arch. Use only the tip, settings, and technique recommended for your bridge. Product demonstration: Waterpik.</figcaption>
        </figure>
      </section>
      <section className="hc-support" aria-labelledby="hc-support-title">
        <h2 id="hc-support-title">Need a hands-on demonstration?</h2>
        <p>Bring your cleaning tools to your next visit. We can help you practice the technique for your bridge. Call us about persistent bleeding, soreness, swelling, or any movement of the bridge.</p>
        <a className="page-hero-cta" href="tel:6313151400">Call 631-315-1400</a>
        <p className="hc-back"><SiteLink href="/patient-information/">← Patient Information</SiteLink></p>
      </section>
      <p className="hc-source">Further reading: <a href="https://www.prosthodontics.org/about-acp/position-statement-maintenance-of-full-arch-implant-restorations/" target="_blank" rel="noopener noreferrer">American College of Prosthodontists — maintaining full-arch implant restorations</a>.</p>
    </PageLayout>
  );
}
