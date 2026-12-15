import { PageLayout } from './PageLayout';
import SiteLink from './components/SiteLink';
import { SourcePhoto } from './components/SegmentedBridgeFeature';
import './styles/segmentedBridges.css';

export default function SegmentedBridgesPage() {
  return <PageLayout kicker="NorthStar · Full-arch implant options" title="Segmented Full-Arch Bridges" subtitle="A natural gumline. A carefully planned smile." description="Explore segmented implant bridges and tooth-only FP1 restorations at NorthStar. See educational photographs and compare designs with a one-piece full-arch bridge." ctaLabel="Explore Your Options" ctaHref="/contact/#consultation">
    <div className="sb-page">
      <nav className="sb-breadcrumb" aria-label="Related treatment"><SiteLink href="/full-arch/">← Full-arch implant options</SiteLink></nav>
      <section className="page-section sb-intro" aria-labelledby="sb-intro-title">
        <div><p className="sb-eyebrow">Designed around your smile</p><h2 id="sb-intro-title">Replacing teeth.<br />Working with your natural gums.</h2><p>Some full-arch restorations replace teeth and lost gum volume together. When the supporting tissues and overall plan allow, a tooth-only design can meet your own gumline without a pink prosthetic gum portion.</p><p>A <strong>segmented restoration</strong> uses separate implant-supported bridges across the arch. An <strong>FP1 restoration</strong> describes what is replaced—the visible tooth crowns. These are different design decisions; FP1 does not specify an implant count or require three bridges.</p></div>
        <figure className="sb-gumline"><SourcePhoto source="natural-gumline-source" viewBox="755 270 525 325" label="Educational example of replacement teeth meeting natural gum tissue, photographed from the supplied brochure" /><figcaption>Tooth-only restoration at the natural gumline.<br />Third-party educational example.</figcaption></figure>
      </section>

      <section className="page-section sb-gallery" aria-labelledby="sb-gallery-title">
        <p className="sb-eyebrow">See the concept</p><h2 id="sb-gallery-title">A smile, before and after.</h2><p className="sb-gallery-note"><strong>Educational example from the supplied Smile Clinic / Smile Systems materials, used with permission.</strong> This patient was not treated by NorthStar. Individual results and suitability vary.</p>
        <div className="sb-smile-pair">
          <figure><div className="sb-photo-label">Before</div><SourcePhoto viewBox="440 460 390 455" label="Before-treatment portrait from the supplied third-party educational case" /><figcaption>Smile before treatment</figcaption></figure>
          <figure><div className="sb-photo-label">After</div><SourcePhoto viewBox="440 960 390 460" label="After-treatment smiling portrait from the same third-party educational case" /><figcaption>Smile shown after treatment</figcaption></figure>
        </div>
        <details className="sb-clinical"><summary>View clinical close-ups <span>Intraoral photographs</span></summary><div className="sb-clinical-grid"><figure><SourcePhoto viewBox="870 465 490 280" label="Before-treatment intraoral photograph from the supplied third-party educational case" /><figcaption>Before treatment</figcaption></figure><figure><SourcePhoto viewBox="870 1125 490 280" label="After-treatment intraoral photograph from the supplied third-party educational case" /><figcaption>Restoration shown after treatment</figcaption></figure></div><p>Photographs reproduced from printed material; print texture and perspective remain. The original treatment records and long-term follow-up are not presented here.</p></details>
      </section>

      <section className="page-section" aria-labelledby="sb-compare-title"><p className="sb-eyebrow">Understand the difference</p><h2 id="sb-compare-title">Two ways to design fixed full-arch teeth.</h2><p>All-on-X describes a full arch supported by implants. It does not, by itself, describe whether the restoration includes pink gum material. The comparison below focuses on restoration design.</p><div className="sb-table-wrap"><table className="sb-table"><caption>Segmented tooth-only design compared with a one-piece bridge that replaces teeth and gum volume</caption><thead><tr><th scope="col">Design question</th><th scope="col">Segmented, tooth-only bridges</th><th scope="col">One-piece bridge with gum replacement</th></tr></thead><tbody>
        <tr><th scope="row">What is replaced?</th><td>Tooth crowns, with the patient’s own gum tissue framing the teeth in an FP1 design.</td><td>Teeth plus missing gum volume, using a pink prosthetic portion when needed.</td></tr>
        <tr><th scope="row">How is it arranged?</th><td>Separate bridge sections. The supplied concept illustrates three bridges on six implants; the plan is individualized.</td><td>A connected bridge across the arch. Implant number and distribution follow the treatment plan.</td></tr>
        <tr><th scope="row">What guides the choice?</th><td>Available bone and gum architecture, implant positions, bite, and space for the restoration.</td><td>These same factors, including how much tissue and facial support need replacement.</td></tr>
        <tr><th scope="row">What about upkeep?</th><td>Daily cleaning around implants and beneath bridges, plus professional maintenance.</td><td>Daily cleaning beneath the bridge and around implants, plus professional maintenance.</td></tr>
      </tbody></table></div><p className="sb-footnote">Neither design is right for everyone. Both can need adjustments, repairs, or replacement. A tooth-only design does not guarantee that grafting or bone reshaping can be avoided.</p></section>

      <section className="page-section sb-planning" id="suitability" aria-labelledby="sb-plan-title">
        <p className="sb-eyebrow">The NorthStar approach</p><h2 id="sb-plan-title">Who may be suited to an FP1 design?</h2>
        <p>An FP1 tooth-only restoration may be an option when you have:</p>
        <ul>
          <li><strong>Preserved vertical bone height.</strong> You have not already lost a substantial amount of the bone height that supports your teeth and gums.</li>
          <li><strong>Sufficiently thick gum tissue.</strong> Your own gum tissue can help frame the replacement teeth and support a natural-looking transition.</li>
          <li><strong>A compatible smile line.</strong> The amount of tooth and gum visible when you smile, together with your lip position, must allow the restoration to blend with your gums without the replacement teeth appearing excessively long.</li>
        </ul>
        <p><strong>Eligibility is determined through NorthStar’s proprietary clinical consultation process and examination.</strong> Dr. Kampf assesses your bone, gum tissue, smile line, and bite alongside 3D imaging to determine whether this type of restoration is appropriate for you. If segmented bridges are being considered, implant position and distribution are also evaluated.</p>
        <p>NorthStar uses prototyping to evaluate smile design, speech, bite, and cleaning access before the final restoration. Your final teeth are planned around the findings from that process and healing.</p>
        <SiteLink className="sb-text-link" href="/full-arch/#temporary-teeth">Learn about temporary teeth and healing <span aria-hidden="true">→</span></SiteLink>
      </section>

      <section className="page-section sb-next"><div><p className="sb-eyebrow">Start with an evaluation</p><h2>Which design fits your smile?</h2><p><strong>$199 total</strong> includes your consultation and CBCT scan. Treatment is quoted separately.</p></div><SiteLink className="sb-button" href="/contact/#consultation">Request a Consultation →</SiteLink><a className="sb-phone" href="tel:6313151400">631-315-1400</a></section>
      <details className="sb-sources"><summary>Educational sources &amp; photo credits</summary><p>Photographs: supplied 3 on 6™ / Smile Clinic / Smile Systems brochures, used with permission. They are third-party examples, not NorthStar patient results. The 3 on 6™ name belongs to its respective owner; this page describes restorative concepts and does not claim authorized-provider status or affiliation.</p><ul><li><a href="https://academy.iti.org/academy/consensus-database/consensus-statement/-/consensus/number-of-implants-placed-for-complete-arch-fixed-prostheses/1701" target="_blank" rel="noopener noreferrer">ITI consensus: planning one-piece and segmented full-arch restorations</a></li><li><a href="https://onlinelibrary.wiley.com/doi/10.1002/ccr3.71954" target="_blank" rel="noopener noreferrer">FP1 restoration and soft-tissue contours: clinical case report</a></li><li><a href="https://pubmed.ncbi.nlm.nih.gov/41720288/" target="_blank" rel="noopener noreferrer">Segmented full-arch bridges: preliminary 14-patient study</a> (limited observational evidence)</li><li><a href="https://blog.iti.org/clinical-insights/10-considerations-on-the-use-o-monolithic-zirconia-for-one-piece-implant-supported-fixed-complete-dental-prostheses/" target="_blank" rel="noopener noreferrer">ITI clinical considerations: space, prototypes, and zirconia restorations</a></li></ul></details>
    </div>
  </PageLayout>;
}
