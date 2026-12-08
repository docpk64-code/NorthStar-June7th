import BoneGraftingVideo from './components/BoneGraftingVideo';
import ProcedureTreatments from './components/ProcedureTreatments';
import { EducationRelated } from './components/EducationCards';
import FullArchOptions from './components/FullArchOptions';
import FullArchPrototype from './components/FullArchPrototype';
import ImplantConsultationLinks from './components/ImplantConsultationLinks';
import { useEffect } from 'react';
import ClinicalWarningCards from './components/ClinicalWarningCards';
import BrooklynNotice from './components/BrooklynNotice';
import SiteLink from './components/SiteLink';
import { offices } from './data/offices';
/**
 * pages/index.tsx — All 10 inner page components
 */

import { navigate } from './Root';
import { useForm, ValidationError } from '@formspree/react';
import { PageLayout } from './PageLayout';
import { dentalImplantFaqs, fullArchFaqs, wisdomTeethFaqs, sedationFaqs, boneGraftingFaqs, boneLossFaqs, failedImplantFaqs } from './data/faqs';
import { SYNDEO_IMG, BA1_IMG, BA2_IMG, PERK_LIP_IMG, PERK_EYE_IMG } from './Hydrafacial-images';

// ─── About ───────────────────────────────────────────────────────────────────
export function AboutPage() {
  return (
    <PageLayout
      kicker="Meet the Practice"
      title="About NorthStar Implant Dentistry"
      subtitle="A patient-centered surgical practice built on precision, comfort, and long-term outcomes."
    >
      <div className="page-section">
        <p className="page-kicker">Our Philosophy</p>
        <h2>Care Built Around You</h2>
        <p>Dr. Peter Kampf and the NorthStar team begin with a conversation about your concerns and treatment goals. At your consultation, we review your options, explain the stages of care, and give you time to ask questions before deciding how to proceed.</p>
      </div>

      <div className="page-section" style={{ position: 'relative' }}>
        <div
          style={{
            minHeight: 'clamp(140px, 40vw, 380px)',
            paddingRight: 'clamp(0px, 42vw, 400px)',
            position: 'relative' as const,
          }}
        >
          <p className="page-kicker">Meet the Doctor</p>
          <img
            loading="lazy"
            src="/assets/dr-peter-kampf-balanced.jpg"
            alt="Dr. Peter Kampf"
            style={{
              width: '360px',
              height: '360px',
              borderRadius: '1rem',
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block',
              position: 'absolute',
              top: '0',
              right: '0',
              border: '3px solid rgba(197,157,60,0.5)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            }}
          />
          <h2>Dr. Peter Kampf</h2>
        </div>
        <div style={{ width: '100%', marginTop: '1.5rem' }}>
          <p>Dr. Peter R. Kampf, DDS, founded NorthStar Implant Dentistry. He graduated from New York University College of Dentistry in 1992 with honors in Oral Medicine and Pathology.</p>
          <p>Dr. Kampf completed a one-year fellowship in Oral and Maxillofacial Surgery at Columbia Presbyterian Hospital and a two-year fellowship in Implant Dentistry at Brookdale Medical Center.</p>
          <p>His clinical focus includes dental implants, bone grafting, and complex oral rehabilitation. He evaluates advanced implant options for patients with severe bone loss and sees patients whose existing implants or restorations need reassessment.</p>

          <p style={{ fontWeight: 700, marginTop: '1.2rem' }}>
            🧾 Education & Training
          </p>
          <ul>
            <li>
              Doctor of Dental Surgery (DDS) — New York University College of
              Dentistry, 1992
            </li>
            <li>
              One-year fellowship in Oral and Maxillofacial Surgery —
              Columbia Presbyterian Hospital, New York
            </li>
            <li>
              Two-year fellowship in Implant Dentistry — Brookdale Medical
              Center, Brooklyn, New York
            </li>
          </ul>

          <p style={{ fontWeight: 700, marginTop: '1rem' }}>
            🔬 Clinical Focus & Interests
          </p>
          <ul>
            <li>
              All phases of dental implants — single tooth, multiple teeth, and
              full-arch restoration
            </li>
            <li>
              Zygomatic and remote anchorage implants for patients with severe
              bone loss
            </li>
            <li>Bone grafting and bone regenerative techniques</li>
            <li>Complex oral rehabilitation and full mouth reconstruction</li>
            <li>Oral medicine and oral pathology</li>
            <li>Atypical facial pain and trigeminal neuralgia</li>
            <li>TMJ syndromes</li>
            <li>Sleep apnea — surgical and dental management</li>
          </ul>

          <p style={{ fontWeight: 700, marginTop: '1rem' }}>
            🏛 Professional Affiliations & Memberships
          </p>
          <ul>
            <li>Member — American Academy of Implant Dentistry (AAID)</li>
            <li>Member — American Dental Association</li>
            <li>Member — New York State Dental Association</li>
          </ul>
        </div>
      </div>

      <div className="page-section" style={{ position: 'relative' }}>
        <div
          style={{
            minHeight: 'clamp(140px, 40vw, 380px)',
            paddingRight: 'clamp(0px, 42vw, 400px)',
            position: 'relative' as const,
          }}
        >
          <p className="page-kicker">Meet the Doctor</p>
          <img
            loading="lazy"
            src="/assets/content/b651509b013bae.jpg"
            alt="Dr. Agnes Nadrag"
            style={{
              position: 'absolute' as const,
              top: 0,
              right: 0,
              width: 'clamp(120px, 38vw, 360px)',
              height: 'clamp(120px, 38vw, 360px)',
              borderRadius: '1rem',
              objectFit: 'cover',
              objectPosition: 'top',
              border: '3px solid rgba(197,157,60,0.5)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            }}
          />
          <h2>Dr. Agnes Nadrag</h2>
        </div>
        <div style={{ width: '100%', marginTop: '1.5rem' }}>
          <p>
            Dr. Agnes Nadrag, DDS, provides general and cosmetic dental care.
            Her work includes preventive care, tooth repair, and cosmetic
            treatment planning. She earned her DDS from New York University
            College of Dentistry in 1993 and speaks English, Polish, and Romanian.
          </p>

          <p style={{ fontWeight: 700, marginTop: '1.2rem' }}>
            🧾 Education & Training
          </p>
          <ul>
            <li>
              Doctor of Dental Surgery (DDS) — New York University College of
              Dentistry, 1993
            </li>
          </ul>

          <p style={{ fontWeight: 700, marginTop: '1rem' }}>
            🏛 Professional Affiliations & Memberships
          </p>
          <ul>
            <li>Member — American Dental Association</li>
            <li>Member — American Association of Dental Examiners</li>
            <li>Member — International Congress of Oral Implantologists</li>
          </ul>

          <p style={{ fontWeight: 700, marginTop: '1rem' }}>
            🗣 Languages Spoken
          </p>
          <ul>
            <li>English · Polish · Romanian</li>
          </ul>
        </div>
      </div>

      <div className="page-section" style={{ position: 'relative' }}>
        <div
          style={{
            minHeight: 'clamp(140px, 40vw, 380px)',
            paddingRight: 'clamp(0px, 42vw, 400px)',
            position: 'relative' as const,
          }}
        >
          <p className="page-kicker">Meet the Doctor</p>
          <img
            loading="lazy"
            src="/assets/content/2fa0c8aba3e20c.jpg"
            alt="Dr. Elisa Nelson"
            style={{
              width: '360px',
              height: '360px',
              borderRadius: '1rem',
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block',
              position: 'absolute',
              top: '0',
              right: '0',
              border: '3px solid rgba(197,157,60,0.5)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            }}
          />
          <h2>Dr. Elisa Nelson</h2>
          <p
            style={{
              fontWeight: 700,
              fontSize: '1.1rem',
              marginBottom: '0.5rem',
            }}
          >
            Dr. Elisa B. Nelson, DDS
          </p>
          <p>
            Dr. Elisa B. Nelson is a highly experienced restorative dentist
            whose career reflects the perfect integration of science, precision,
            and artistry. With over three decades of clinical experience, she is
            known for delivering refined, natural-looking results while
            maintaining an unwavering commitment to patient comfort and
            long-term oral health.
          </p>
        </div>
        <div style={{ width: '100%', marginTop: '1.5rem' }}>
          <p>
            A graduate of New York University College of Dentistry, Dr. Nelson
            earned her Doctor of Dental Surgery degree in 1992. She then
            completed a General Practice Residency at Flushing Hospital Medical
            Center, where she received advanced training in comprehensive care,
            complex restorative dentistry, and patient management.
          </p>
          <p>
            Following her residency, Dr. Nelson joined her father, Dr. Henry
            Nelson, in his established Woodhaven practice—continuing a legacy of
            compassionate, relationship-based dentistry. She later founded her
            own practice on Long Island, where she has built a reputation for
            excellence and continuity of care, treating multiple generations of
            families over the course of her career.
          </p>
          <p>
            Dr. Nelson's approach to dentistry is deeply personal. She believes
            every patient deserves individualized attention, thoughtful
            treatment planning, and a calm, welcoming environment. Her patients
            often describe her care as meticulous, gentle, and highly
            attentive—qualities that have earned lasting trust within the
            community.
          </p>
          <p>
            Dr. Nelson shares a longstanding professional connection with Dr.
            Peter Kampf—both were classmates at NYU College of Dentistry,
            graduating in 1992. This shared foundation reflects a mutual
            commitment to excellence, precision, and continued advancement in
            modern dentistry.
          </p>
          <p>
            Today, Dr. Nelson continues to provide comprehensive restorative
            care with a focus on aesthetics, function, and long-term
            stability—an approach that aligns seamlessly with the philosophy of
            NorthStar Implant Dentistry.
          </p>

          <p style={{ fontWeight: 700, marginTop: '1.2rem' }}>
            🧾 Education &amp; Training
          </p>
          <ul>
            <li>
              Bachelor of Arts — Long Island University (C.W. Post Campus), 1984
            </li>
            <li>
              Doctor of Dental Surgery (DDS) — New York University College of
              Dentistry, 1992
            </li>
            <li>
              General Practice Residency — Flushing Hospital Medical Center,
              1992–1993
            </li>
          </ul>

          <p style={{ fontWeight: 700, marginTop: '1rem' }}>
            🏛 Professional Affiliations &amp; Memberships
          </p>
          <ul>
            <li>Member — American Dental Association</li>
            <li>Member — New York State Dental Association</li>
            <li>Member — Academy of General Dentistry</li>
            <li>Member — Suffolk County Dental Society</li>
            <li>Member — American Academy of Clear Aligners</li>
            <li>Member — Spear Study Club</li>
          </ul>
        </div>
      </div>

      <div className="page-section" style={{ position: 'relative' }}>
        <div
          style={{
            minHeight: 'clamp(140px, 40vw, 380px)',
            paddingRight: 'clamp(0px, 42vw, 400px)',
            position: 'relative' as const,
          }}
        >
          <p className="page-kicker">Meet the Doctor</p>
          <img
            loading="lazy"
            src="/assets/content/057b267a9921a8.jpg"
            alt="Dr. Carlos Garcia"
            style={{
              position: 'absolute' as const,
              top: 0,
              right: 0,
              width: 'clamp(120px, 38vw, 360px)',
              height: 'clamp(120px, 38vw, 360px)',
              borderRadius: '1rem',
              objectFit: 'cover' as const,
              objectPosition: 'top' as const,
              border: '3px solid rgba(197,157,60,0.5)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            }}
          />
          <h2>Dr. Carlos Garcia</h2>
        </div>
      </div>

      <div className="page-section">
        <p className="page-kicker">The Office</p>
        <h2>A Calm, Welcoming Environment</h2>
        <p>Find office hours, addresses, and directions for <SiteLink href="/locations/">NorthStar’s locations</SiteLink>. Our scheduling team can help you choose an office and confirm the address before your visit.</p>
      </div>
    </PageLayout>
  );
}

// ─── Procedures ──────────────────────────────────────────────────────────────
export function ProceduresPage() {
  return (
    <PageLayout
      kicker="Comprehensive Care"
      title="Procedures"
      subtitle="From initial evaluation through final restoration, NorthStar offers a full spectrum of surgical and implant procedures."
    >
      <ProcedureTreatments />
    </PageLayout>
  );
}

// ─── Dental Implants ─────────────────────────────────────────────────────────
function RestorativeCareSummary() {
  return (
    <section className="page-section implant-start">
      <h2>NorthStar provides implant surgery and your final teeth</h2>
      <p>Our team plans and provides your implant surgery and final crown, bridge, or full-arch restoration. If your plan includes temporary teeth, we’ll explain what kind and when they may be fitted.</p>
      <p>Ask for a written estimate showing what’s included for surgery, temporary and final teeth, and follow-up visits. Review <SiteLink href="/implant-cost-financing/">cost and financing</SiteLink>, see <SiteLink href="/implant-treatment-examples/">treatment examples</SiteLink>, or read <SiteLink href="/procedure/restorative-coordination/">how NorthStar coordinates your care</SiteLink>.</p>
      <h3>Request a consultation at your preferred office</h3>
      <p>Choose an office and our team will call you to discuss scheduling.</p>
      <ImplantConsultationLinks />
    </section>
  );
}

function ImplantOfficeInformation() {
  return (
    <section className="page-section">
      <h2>Plan your visit to NorthStar</h2>
      <p>Check office details, hours, and directions for <SiteLink className="implant-guide-link" href="/locations/briarwood/">Briarwood, Queens</SiteLink>, <SiteLink className="implant-guide-link" href="/locations/manhattan/">Manhattan</SiteLink>, or <SiteLink className="implant-guide-link" href="/locations/commack/">Commack, Long Island</SiteLink>.</p>
    </section>
  );
}

export function DentalImplantsPage() {
  return (
    <PageLayout
      kicker="Precision Restoration"
      title="Dental Implants"
      faqs={dentalImplantFaqs}
      subtitle="Explore implant options for a missing tooth, several teeth, or a full arch in Queens, Manhattan, and Commack."
      ctaLabel="Request a Consultation"
      ctaHref="/contact/#consultation"
    >
      <RestorativeCareSummary />
      <div className="page-section">
        <p className="page-kicker">What Is a Dental Implant?</p>
        <h2>A Long-Term Option for Replacing Missing Teeth</h2>
        <p>
          A dental implant is a post placed in the jawbone to support a
          replacement tooth or teeth. As the bone heals around the implant,
          the implant can support a crown, bridge, or denture. Implant-supported
          teeth can help restore chewing and improve the appearance of your smile.
        </p>
        <p>
          How long an implant and its restoration last varies. Daily cleaning
          and regular dental visits help maintain the tissues around the implant
          and allow your dentist to check the fit and condition of your replacement teeth.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Am I a Candidate?</p>
        <h2>Who Is a Good Candidate for Implants?</h2>
        <ul>
          <li>
            <strong>Adequate bone density and volume</strong> — sufficient
            jawbone is needed to support the implant. Patients with bone loss
            may require a bone graft prior to placement.
          </li>
          <li>
            <strong>Healthy gums</strong> — active gum disease must be treated
            before implant surgery to ensure a healthy foundation.
          </li>
          <li>
            <strong>Good overall health</strong> — most healthy adults are
            candidates. Certain conditions such as uncontrolled diabetes or
            blood disorders may require additional evaluation.
          </li>
          <li>
            <strong>Non-smoker or willing to quit</strong> — smoking
            significantly impairs healing and reduces implant success rates. We
            strongly encourage patients to stop smoking before and after
            surgery.
          </li>
          <li>
            <strong>Commitment to oral hygiene</strong> — long-term implant
            success depends on consistent brushing, flossing, and regular
            professional maintenance.
          </li>
        </ul>
        <p>
          The best way to determine whether implants are right for you is
          through a comprehensive consultation with our surgical team, which
          may include 3D imaging to assess your bone and anatomy in detail. Even
          patients who have been told they are not candidates elsewhere may have
          options — including bone grafting or specialized remote anchorage
          techniques.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>Step by Step</h2>
        <div className="page-card-grid">
          {[
            {
              title: '1. Consultation',
              body: 'Your journey begins with a comprehensive evaluation including a clinical examination, review of your medical and dental history, and cone beam CT (3D) imaging when indicated. This gives our surgeon a complete picture of your bone volume, anatomy, and overall oral health — and forms the foundation of your personalized treatment plan.',
            },
            {
              title: '2. Treatment Planning',
              body: 'Using advanced digital planning software, your surgeon maps the ideal position, angulation, and depth of your implant on a virtual 3D model of your anatomy. When appropriate, a custom surgical guide can help transfer that plan to surgery.',
            },
            {
              title: '3. Implant Placement',
              body: 'The surgical appointment is performed under local anesthesia with sedation options available. A small channel is made in the bone and the titanium implant is carefully seated into position. Depending on the treatment plan, bone grafting may be done before or during implant placement.',
            },
            {
              title: '4. Healing (Osseointegration)',
              body: 'Bone heals around the implant over time. Healing often takes several months and can vary with your anatomy, health, and whether grafting is needed. We’ll monitor your healing and discuss temporary teeth if they’re part of your plan.',
            },
            {
              title: '5. Final Restoration',
              body: 'Once the implant has healed and is ready to support your restoration, NorthStar fits and delivers the final crown, bridge, or prosthesis.',
            },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="page-section">
        <h2>Risks, alternatives, and ongoing care</h2>
        <p>
          Possible complications include infection, injury to nearby nerves or
          teeth, problems with the sinus for some upper-jaw implants, and an
          implant failing to heal or becoming loose later. Your dentist can
          explain which risks are most relevant to your treatment plan.
        </p>
        <p>
          Depending on which teeth are missing and the condition of your
          remaining teeth, alternatives may include a tooth-supported bridge
          or a removable partial or full denture. Ask how each option would
          affect chewing, cleaning, and follow-up care.
        </p>
        <p>
          After treatment, follow the cleaning instructions for your specific
          restoration and return for regular exams and professional cleanings.
          Contact the practice if an implant or replacement tooth feels loose
          or painful.
        </p>
        <p>
          <a href="https://www.fda.gov/medical-devices/dental-devices/dental-implants-what-you-should-know">FDA patient guide to implant benefits and risks</a>
        </p>
      </section>

      <div className="page-section">
        <p className="page-kicker">Ready to Begin?</p>
        <h2>Request an Implant Consultation</h2>
        <p>
          At your consultation, we’ll discuss what you want to improve, review
          your treatment options, and explain the likely timeline and costs.
          <a className="implant-guide-link" href="/contact/#consultation"> Request a consultation</a>
        </p>
      </div>
      <EducationRelated slugs={['diabetes-and-dental-implants', 'smoking-vaping-and-implant-treatment']} />
      <ImplantOfficeInformation />
    </PageLayout>
  );
}

// ─── Full-Arch ───────────────────────────────────────────────────────────────
export function FullArchPage() {
  return (
    <PageLayout
      kicker="All-on-X and implant-supported teeth"
      title="Full-Arch Dental Implants"
      faqs={fullArchFaqs}
      subtitle="Explore fixed implant bridges and removable implant-retained dentures for a full set of upper or lower teeth."
      description="Compare All-on-X and other full-arch dental implant options. NorthStar provides surgery and the final teeth. Consultations in Queens, Manhattan, and Commack."
      ctaLabel="Request a Consultation"
      ctaHref="/contact/#consultation"
    >
      <RestorativeCareSummary />
      <div className="page-section">
        <p className="page-kicker">What Is Full-Arch?</p>
        <h2>Restoring an Entire Arch of Teeth</h2>
        <p>Full-arch treatment replaces a complete upper or lower set of missing or failing teeth. A fixed bridge attaches to implants and stays in place during daily use. An implant-retained overdenture is removable by the patient for cleaning.</p>
        <p>Conventional implants, advanced anchorage techniques, and removable designs address different needs. The number and position of implants, need for grafting, and timing of temporary teeth depend on your examination, 3D imaging, and restorative plan.</p>
      </div>

      <FullArchPrototype />
      <EducationRelated slugs={['why-we-use-smile-prototypes', 'what-permanent-teeth-means', 'cleaning-under-an-implant-bridge']} />
      <FullArchOptions />
      <ImplantOfficeInformation />

      <div className="page-section">
        <p className="page-kicker">Benefits of a Fixed Bridge</p>
        <h2>Why Patients Choose Fixed Full-Arch Teeth</h2>
        <ul>
          <li>
            <strong>Fixed and non-removable</strong> — unlike traditional
            dentures, full-arch restorations are anchored securely and stay in
            place during eating, speaking, and sleeping.
          </li>
          <li>
            <strong>Dramatically improved chewing function</strong> — patients
            can enjoy a wide variety of foods, including those that were
            impossible with loose or uncomfortable dentures.
          </li>
          <li>
            <strong>Support for bone health</strong> — implants transfer chewing forces to the supporting bone. Bone loss and implant complications can still occur, so home care and monitoring remain essential.
          </li>
          <li>
            <strong>Natural appearance</strong> — the final prosthesis is
            custom-designed to match your facial features and provide a
            beautiful, proportional smile.
          </li>
          <li>
            <strong>Long-term durability</strong> — with proper care and
            maintenance, full-arch restorations can last many years, making them
            one of the most durable and cost-effective tooth replacement options
            available.
          </li>
          <li>
            <strong>Immediate results in many cases</strong> — many patients
            leave surgery with a functional provisional prosthesis the same day,
            dramatically reducing the time spent without teeth.
          </li>
        </ul>
      </div>

      <div className="page-section">
        <p className="page-kicker">The Journey</p>
        <h2>What Full-Arch Treatment Looks Like</h2>
        <p>
          The process begins with a comprehensive consultation and 3D cone beam
          CT imaging to evaluate your bone volume, anatomy, and overall oral
          health. NorthStar’s surgical and restorative teams work together
          to develop a coordinated treatment plan that defines implant
          positions, prosthesis design, and the overall timeline before any
          surgery takes place.
        </p>
        <p>
          On surgery day, any remaining failing teeth are extracted, the
          implants are placed, and — in qualifying cases — a provisional
          prosthesis is attached the same day. Over the following three to six
          months, osseointegration occurs as the implants fuse with the bone.
          During the prototype stage, you and your dentist evaluate the smile design,
          speech, and bite, and review any refinements. After the clinical and design
          reviews, your final custom prosthesis is fabricated and delivered by NorthStar. The timing of final teeth varies with your anatomy, healing, grafting needs, and restorative plan; your team will discuss an individualized timeline. Our team
          supports you at every stage with detailed instructions, follow-up
          visits, and compassionate, attentive care.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Is Full-Arch Right for You?</p>
        <h2>Request a Full-Arch Consultation</h2>
        <p>
          Full-arch implant restoration can be life-changing for patients who
          are struggling with failing teeth, ill-fitting dentures, or
          significant tooth loss. NorthStar Implant Dentistry has the surgical
          expertise, advanced technology, and collaborative care model to guide
          you through this process with confidence and precision.
          <a className="implant-guide-link" href="/contact/#consultation"> Request a consultation</a> to discuss your options.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── Wisdom Teeth ─────────────────────────────────────────────────────────────
export function WisdomTeethPage() {
  return (
    <PageLayout
      kicker="Surgical Expertise"
      title="Wisdom Teeth Removal"
      faqs={wisdomTeethFaqs}
      subtitle="Expert evaluation, comfort-focused planning, and skilled removal of symptomatic or impacted wisdom teeth."
    >
      <div className="page-section">
        <p className="page-kicker">When Is Removal Necessary?</p>
        <h2>Understanding Wisdom Teeth</h2>
        <p>
          Wisdom teeth — also known as third molars — are the last teeth to
          develop, typically appearing between the ages of 17 and 25. Because
          the modern human jaw often does not have enough space to accommodate
          them, wisdom teeth frequently become impacted — meaning they are
          unable to fully erupt into a normal position. Impacted wisdom teeth
          can cause significant problems if left untreated, including pain,
          infection, damage to neighboring teeth, cyst formation, and crowding
          of the existing bite.
        </p>
        <p>
          Even wisdom teeth that appear to have erupted partially can harbor
          bacteria in the surrounding gum pocket that is extremely difficult to
          clean, making them prone to recurrent infection and decay. In these
          situations, removal is often the most prudent course of action —
          preventing more serious problems down the road and protecting the
          health of the surrounding teeth and bone.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Signs & Symptoms</p>
        <h2>How to Know If Your Wisdom Teeth Are a Problem</h2>
        <ul>
          <li>
            <strong>Pain or pressure at the back of the mouth</strong> —
            persistent aching or sharp pain in the upper or lower jaw near the
            back teeth is one of the most common signs of a problematic wisdom
            tooth.
          </li>
          <li>
            <strong>Swelling, redness, or tenderness of the gums</strong> —
            inflammation around a partially erupted wisdom tooth often indicates
            infection of the surrounding tissue, a condition called
            pericoronitis.
          </li>
          <li>
            <strong>Difficulty opening the mouth or jaw stiffness</strong> —
            infection or inflammation from a wisdom tooth can cause limited jaw
            opening (trismus) and significant discomfort.
          </li>
          <li>
            <strong>Bad taste or odor near the back of the mouth</strong> —
            bacteria trapped beneath a partially erupted wisdom tooth can
            produce a persistent bad taste or smell that does not resolve with
            brushing.
          </li>
          <li>
            <strong>
              Visible partially erupted tooth or flap of gum tissue
            </strong>{' '}
            — a wisdom tooth poking through the gum at an angle, or a flap of
            tissue partially covering it, is a clear sign of impaction that
            warrants evaluation.
          </li>
          <li>
            <strong>Referred pain to the ear, jaw, or head</strong> — wisdom
            tooth pressure can radiate to surrounding structures, sometimes
            being mistaken for earache or headache.
          </li>
        </ul>
      </div>

      <div className="page-section">
        <p className="page-kicker">The Procedure</p>
        <h2>What to Expect During Removal</h2>
        <p>
          Before surgery, cone beam CT (3D) imaging is obtained to map the
          precise position and orientation of each wisdom tooth and its
          proximity to important structures such as the inferior alveolar nerve
          in the lower jaw and the maxillary sinuses above the upper back teeth.
          Your evaluation considers the position, depth, and orientation of
          each tooth to determine whether removal is appropriate and to plan
          the surgical approach for your individual anatomy.
        </p>
        <p>
          The procedure is performed under local anesthesia. IV sedation is
          available and highly recommended for patients who prefer to be relaxed
          and unaware during the surgery — many patients report having little to
          no memory of the procedure at all. Depending on the degree of
          impaction, a small incision in the gum may be needed to access the
          tooth. It may then be sectioned into smaller pieces for easier,
          less traumatic removal. The entire procedure typically takes between
          30 and 90 minutes depending on the number of teeth and complexity.
          Most patients go home the same day and are comfortable within a few
          days.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Recovery</p>
        <h2>Healing After Wisdom Tooth Surgery</h2>
        <p>
          The first 24 to 48 hours after surgery are when swelling, soreness,
          and minor bleeding are most pronounced. Applying ice packs, keeping
          your head elevated, and taking prescribed medications as directed will
          help manage discomfort effectively. A soft diet — including foods like
          yogurt, smoothies, mashed potatoes, and soup — is recommended for the
          first several days. Avoid hard foods while the surgical sites are
          healing, and follow your written instructions for keeping the area
          clean. Avoid using straws, smoking, and vigorous rinsing,
          all of which can dislodge the blood clot forming in the socket and
          increase the risk of dry socket.
        </p>
        <p>
          Most patients return to normal daily activities within three to five
          days, with complete tissue healing over the following two to three
          weeks. Our team provides thorough written post-operative instructions
          and is available by phone to answer any questions during your
          recovery. A follow-up visit is typically scheduled one to two weeks
          after surgery to confirm healing is progressing well.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Ready to Schedule?</p>
        <h2>Get an Evaluation Today</h2>
        <p>
          If you are experiencing pain or discomfort in the back of your jaw —
          or if your dentist has recommended wisdom tooth evaluation — do not
          wait. Early assessment and timely removal, when indicated, prevents
          more serious complications and typically results in a faster, easier
          recovery. Contact NorthStar Implant Dentistry to schedule your
          consultation today.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── Sedation ────────────────────────────────────────────────────────────────
export function SedationPage() {
  return (
    <PageLayout
      kicker="Comfort-First Approach"
      title="Sedation Options"
      faqs={sedationFaqs}
      subtitle="Learn how NorthStar plans for comfort during treatment and supports you through recovery."
    >
      <div className="page-section" id="treatment-comfort">
        <h2>How will you keep me comfortable?</h2>
        <p>
          If you’re worried about pain or have had a difficult dental visit, tell
          us what concerns you most. We’ll explain how we numb the treatment
          area, whether sedation may be appropriate for you, and what sensations
          you might notice during the procedure.
        </p>
        <p>
          Before you go home, we’ll review what to expect during recovery, how to
          manage discomfort, and when to call the office for help.
        </p>
        <p>
          Sedation may be considered for patients who experience dental anxiety or
          fear, patients undergoing lengthy or complex surgical procedures,
          patients with a strong gag reflex, patients who have had difficult
          experiences with dental care in the past, and patients who simply
          prefer to be relaxed and unaware during their treatment. Our team will
          discuss your options, your medical history, and your preferences
          during your consultation to determine the most appropriate level of
          sedation for your procedure.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Your Options</p>
        <h2>Sedation &amp; Anesthesia Options</h2>
        <div className="page-card-grid">
          {[
            {
              title: 'Local Anesthesia',
              body: 'Local anesthesia numbs the treatment area while you stay awake. You may still feel pressure or movement. Tell your care team if you feel pain or need a pause.',
            },
            {
              title: 'Nitrous Oxide',
              body: 'Nitrous oxide — commonly known as laughing gas — is inhaled through a small mask placed over the nose. It produces a pleasant sense of relaxation and mild euphoria within minutes, reducing anxiety while keeping you conscious and cooperative. The effects wear off almost immediately after the mask is removed, allowing most patients to drive themselves home after their appointment.',
            },
            {
              title: 'Oral Sedation',
              body: 'Oral sedation uses prescribed medication to help you relax. The medicine, timing, and intended sedation level are selected for your needs. Follow your team’s instructions and arrange for a responsible adult to accompany you home.',
            },
            {
              title: 'IV Sedation',
              body: 'IV describes how medication is given. Your sedation level determines your awareness and monitoring needs. You may receive moderate or deep sedation depending on your assessment and plan. Your team will explain the intended level, monitoring, and recovery requirements. A responsible adult must accompany you home afterward.',
            },
            {
              title: 'General Anesthesia',
              body: 'With general anesthesia, you are unconscious during the procedure. A qualified anesthesia provider monitors you and supports your breathing as needed. Your care team evaluates whether this option is appropriate for your procedure and medical history and discusses the care setting, preparation, and recovery with you.',
            },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="page-section" aria-labelledby="sedation-level-title">
        <p className="page-kicker">Know what to expect</p>
        <h2 id="sedation-level-title" style={{ scrollMarginTop: '8rem' }}>Understanding your sedation level</h2>
        <p>Ask which level is planned, who will administer and monitor it, and where your care will take place.</p>
        <div className="page-card-grid">
          <div className="page-card"><h3>Moderate sedation</h3><p>You are relaxed or sleepy and can respond to speech or touch.</p></div>
          <div className="page-card"><h3>Deep sedation</h3><p>You are harder to wake and may need help maintaining your breathing.</p></div>
          <div className="page-card"><h3>General anesthesia</h3><p>You are unconscious. Your anesthesia team manages your breathing and monitors you throughout treatment.</p></div>
        </div>
        <p>Learn more: <a href="https://medlineplus.gov/anesthesia.html" target="_blank" rel="noopener noreferrer">NIH overview of anesthesia</a> and <a href="https://www.op.nysed.gov/professions/dentists/dental-anesthesia-sedation-certification" target="_blank" rel="noopener noreferrer">New York dental anesthesia certification</a>.</p>
      </section>

      <div className="page-section">
        <p className="page-kicker">Safety</p>
        <h2>Our Commitment to Your Safety</h2>
        <p>
          Patient safety is our highest priority during every sedation
          procedure. All sedation at NorthStar is administered and monitored by
          trained professionals following established protocols and guidelines.
          Throughout your procedure, your vital signs — including blood
          pressure, heart rate, oxygen saturation, and respiratory rate — are
          continuously monitored using state-of-the-art equipment. Emergency
          reversal agents, oxygen, and resuscitation equipment are always
          immediately available.
        </p>
        <p>
          Prior to any sedation, a thorough review of your medical history,
          current medications, and allergies is conducted to identify any
          contraindications and customize your sedation plan for maximum safety
          and effectiveness. Our team will provide you with detailed
          pre-operative instructions — including fasting guidelines and
          medication adjustments — to ensure your procedure proceeds safely.
          Your team will explain the benefits, risks, and alternatives before you decide.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Ready to Schedule?</p>
        <h2>Let Us Make Your Experience Comfortable</h2>
        <p>
          You should never avoid needed dental care because of fear or anxiety.
          At NorthStar, we are committed to creating an environment where every
          patient feels safe, respected, and cared for — regardless of their
          level of dental anxiety. Contact us to discuss your sedation options
          and take the first step toward stress-free care.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── Patient Information ──────────────────────────────────────────────────────
export function PatientInfoPage() {
  return (
    <PageLayout
      kicker="Prepare for Your Visit"
      title="Patient Information"
      subtitle="Everything you need to know before, during, and after your appointment at NorthStar."
    >
      <div className="page-section">
        <p className="page-kicker">New Patients</p>
        <h2>What to Bring to Your First Visit</h2>
        <ul>
          <li>
            <strong>Photo ID</strong> — a valid government-issued photo
            identification such as a driver's license or passport.
          </li>
          <li>
            <strong>Insurance card</strong> — bring your dental and/or medical
            insurance card if applicable. We will verify your coverage and
            explain your benefits at your appointment.
          </li>
          <li>
            <strong>List of current medications</strong> — include the name,
            dosage, and frequency of all prescription medications,
            over-the-counter drugs, vitamins, and supplements you take
            regularly.
          </li>
          <li>
            <strong>Completed new patient forms</strong> — to save time at your
            appointment, please complete your new patient forms in advance. You
            can access them on our Patient Forms page.
          </li>
          <li>
            <strong>Recent X-rays or dental records</strong> — if you have had
            recent dental X-rays or a cone beam CT scan taken elsewhere, please
            bring them or request that they be forwarded to our office prior to
            your visit. This can reduce duplication and help us evaluate your
            case more efficiently.
          </li>
          <li>
            <strong>A list of questions</strong> — we encourage you to write
            down any questions or concerns you have about your oral health or
            proposed treatment so we can address them thoroughly during your
            appointment.
          </li>
        </ul>
      </div>

      <div className="page-section">
        <p className="page-kicker">Forms</p>
        <h2>
          <span
            onClick={() => navigate('/patient-forms')}
            style={{
              cursor: 'pointer',
              color: '#c59d3c',
              textDecoration: 'underline',
              textDecorationColor: 'rgba(197,157,60,0.4)',
              textUnderlineOffset: '4px',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.textDecorationColor = '#c59d3c')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.textDecorationColor =
                'rgba(197,157,60,0.4)')
            }
          >
            Patient Forms
          </span>
        </h2>
        <p>
          Please complete your patient forms before your first visit to help us
          serve you efficiently. You can access all required forms — including
          the Registration Form, Medical History, Dental History, Financial
          Policy, and HIPAA Acknowledgment — on our dedicated Patient Forms
          page. Click the link above or use the Patient Forms button on our home
          page to get started.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Insurance & Financing</p>
        <h2>Payment & Coverage Options</h2>
        <p>
          NorthStar Implant Dentistry accepts most major dental insurance plans
          and will work with your carrier to maximize your benefits. Our team
          will review your coverage prior to treatment and provide a clear
          explanation of your out-of-pocket responsibilities before any
          procedure begins. We believe financial considerations should never
          stand in the way of the care you need — and we are committed to
          transparency and communication every step of the way.
        </p>
        <p>
          For patients without insurance or for procedures not covered by
          insurance, we offer flexible financing options through third-party
          providers including CareCredit and Lending Club Patient Solutions.
          These programs allow you to spread the cost of treatment over
          manageable monthly payments, often with low or no interest options for
          qualified applicants. Ask our team for details during your
          consultation.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Before Your Procedure</p>
        <h2>Pre-Operative Instructions</h2>
        <p>
          Proper preparation before your procedure helps ensure your safety and
          a smooth surgical experience. If you are receiving IV sedation or
          general anesthesia, you must not eat or drink anything — including
          water — for at least eight hours before your scheduled appointment
          time. A responsible adult must accompany you to and from the office
          and remain available to assist you for the remainder of the day.
        </p>
        <p>
          If you take daily medications, ask our office whether you should
          continue taking them on the morning of surgery — some medications
          should be taken as usual with a small sip of water, while others may
          need to be temporarily adjusted. Wear comfortable, loose-fitting
          clothing with short or rolled-up sleeves to allow easy access to your
          arm for IV placement if needed. Remove contact lenses and avoid
          wearing nail polish on the day of surgery as these can interfere with
          monitoring equipment.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">After Your Procedure</p>
        <h2>Post-Operative Care</h2>
        <p>
          Following surgery, rest is essential for the first 24 hours. Avoid
          strenuous physical activity, bending, and lifting for at least two to
          three days. Keep your head elevated — even while sleeping — to
          minimize swelling. Apply ice packs to the outside of your face in
          20-minute intervals during the first 24 to 48 hours to reduce swelling
          and discomfort. Do not use ice after 48 hours; gentle heat may be
          applied thereafter if needed.
        </p>
        <p>
          Eat soft foods and stay well hydrated. Avoid hard, crunchy, or spicy
          foods until instructed otherwise. Do not use a straw, smoke, or rinse
          vigorously for at least 48 hours following extraction procedures, as
          this can dislodge the protective blood clot from the surgical site.
          Take all prescribed medications exactly as directed. If you experience
          excessive bleeding, severe swelling, fever, or unusual pain not
          controlled by medication, contact our office immediately.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── Technology ──────────────────────────────────────────────────────────────
export function TechnologyPage() {
  return (
    <PageLayout
      kicker="Digitally Guided Care"
      title="Technology"
      subtitle="Advanced imaging, diagnostics, and digital planning tools that support predictable outcomes and clear communication."
    >
      <div className="page-section">
        <p className="page-kicker">Our Technology</p>
        <h2>Precision Tools for Better Outcomes</h2>
        <p>
          At NorthStar Implant Dentistry, advanced technology is not a luxury —
          it is a fundamental part of how we deliver safe, predictable, and
          exceptional care. Every tool we invest in serves a direct purpose: to
          give our surgeons better information, improve the accuracy of every
          procedure, and provide our patients with outcomes they can trust. From
          the moment you walk in for a consultation to the final placement of
          your restoration, technology guides every decision we make.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Imaging</p>
        <h2>3D Cone Beam CT Imaging</h2>
        <p>
          Our in-office cone beam computed tomography (CBCT) scanner produces
          high-resolution three-dimensional images of your teeth, jawbone,
          nerves, sinuses, and surrounding craniofacial structures in a single
          low-radiation scan completed in under a minute. Unlike conventional
          two-dimensional dental X-rays, CBCT imaging reveals your anatomy in
          all three planes — allowing our surgeons to measure bone volume and
          density at the exact implant site, identify the precise location of
          the inferior alveolar nerve and maxillary sinuses, detect pathology
          that is invisible on 2D films, and plan complex procedures with a
          level of anatomical awareness that simply was not possible a
          generation ago.
        </p>
        <p>
          NorthStar uses CBCT when 3D imaging is clinically indicated, including to assess some cases involving impacted teeth, severe bone loss, or full-mouth reconstruction.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Digital Planning</p>
        <h2>Guided Implant Surgery</h2>
        <p>
          Using specialized implant planning software, our surgeons import your
          CBCT scan and create a precise virtual model of your anatomy. On this
          digital model, each implant is planned to the exact position, depth,
          and angulation that will produce the best surgical and restorative
          outcome. Bone quality, available width and height, proximity to nerves
          and sinuses, and the planned restorative design are all factored into
          the virtual plan before a single incision is made.
        </p>
        <p>
          From this digital plan, a custom surgical guide can be fabricated — a
          precisely fitting appliance that is placed over your teeth during
          surgery and directs the drill to the exact planned position,
          eliminating guesswork and dramatically reducing the margin of error.
          Guided surgery results in more accurate implant placement, shorter
          procedure times, less tissue trauma, and more predictable healing
          outcomes. It represents the highest standard of care in modern implant
          dentistry.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Additional Tools</p>
        <h2>More Technology We Use</h2>
        <div className="page-card-grid">
          {[
            {
              title: 'Digital Intraoral Scanning',
              body: 'Intraoral scanners capture precise digital impressions of your teeth and gums without the need for traditional impression trays and materials. The result is a highly accurate digital model that can be shared electronically with your restorative dentist or dental laboratory, improving the fit and quality of crowns, bridges, and prostheses while reducing chair time and patient discomfort.',
            },
            {
              title: 'Piezoelectric Surgery',
              body: 'Piezoelectric ultrasonic instruments use precisely controlled vibrations to cut bone with exceptional accuracy while leaving soft tissue — including nerves and blood vessels — virtually unharmed. This technology is particularly valuable during sinus lifts, bone grafting, and nerve proximity procedures, where protecting adjacent structures is paramount. Patients typically experience less swelling and faster healing compared to conventional rotary instruments.',
            },
            {
              title: 'Platelet-Rich Fibrin (PRF)',
              body: "Platelet-Rich Fibrin (PRF) is a regenerative technique in which a small sample of the patient's own blood is spun in a centrifuge to concentrate growth factors and platelets. The resulting membrane or gel is applied to surgical sites to accelerate tissue healing, promote bone regeneration, and reduce post-operative inflammation. PRF is a natural, safe, and effective way to enhance outcomes in grafting and implant procedures.",
            },
          ].map((card, i) => (
            <div key={i} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <p className="page-kicker">Experience the Difference</p>
        <h2>See Our Technology Firsthand</h2>
        <p>
          We welcome you to visit NorthStar and see our facility and technology
          for yourself. Our team is happy to walk you through our diagnostic and
          planning process so you can understand exactly how your care will be
          delivered before committing to treatment. Contact us to schedule your
          consultation today.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────
export function ContactPage() {
  const [formState, handleFormspreeSubmit] = useForm('xbdpbdkj');
  const activeOffices = offices.filter(office => !office.comingSoon);
  const requestedOffice = new URLSearchParams(window.location.search).get('office');
  const preferredOffice = activeOffices.find(office => office.id === requestedOffice);

  useEffect(() => {
    if (window.location.hash !== '#consultation') return;
    const frame = requestAnimationFrame(() => document.getElementById('consultation')?.scrollIntoView?.());
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <PageLayout
      kicker="Start Here"
      title="Contact & Schedule"
      subtitle="Request a callback about an appointment or ask us about implants, wisdom teeth, sedation, or our other services."
      ctaLabel="Go to the Consultation Form"
      ctaHref="#consultation"
    >
      <style>{`
        .ns-contact-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1.5rem; }
        #consultation { scroll-margin-top:7rem; }
        @media (max-width:700px) { .ns-contact-grid { grid-template-columns:1fr; } }
      `}</style>
      <div className="ns-contact-grid">
        {/* Info column */}
        <div>
          <div className="page-section">
            <p className="page-kicker">Office Locations</p>
            <h2>Find Us</h2>
            {[
              {
                id: 'briarwood', name: 'Briarwood, NY',
                address: '139-12 84th Drive, Suite 1G, Briarwood, NY 11435',
                phone: '631-315-1400',
                tel: '6313151400',
                maps: 'https://maps.google.com/?q=139-12+84th+Drive+Suite+1G+Briarwood+NY+11435',
              },
              {
                id: 'manhattan', name: 'New York, NY',
                address: '333 East 34th Street, Suite M1, New York, NY 10016',
                phone: '631-315-1400',
                tel: '6313151400',
                maps: 'https://maps.google.com/?q=333+East+34th+Street+Suite+M1+New+York+NY+10016',
              },
              {
                id: 'commack', name: 'Commack, NY',
                address: '283 Commack Road, Suite 130, Commack, NY 11725',
                phone: '631-315-1400',
                tel: '6313151400',
                maps: 'https://maps.google.com/?q=283+Commack+Road+Suite+130+Commack+NY+11725',
              },
            ].map((loc) => (
              <div
                key={loc.name}
                style={{
                  marginBottom: '1.25rem',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid #e8ecf2',
                }}
              >
                <p
                  style={{
                    fontWeight: 700,
                    color: '#07111c',
                    margin: '0 0 0.25rem',
                    fontSize: '1.05rem',
                  }}
                >
                  <SiteLink href={`/locations/${loc.id}/`}>{loc.name} →</SiteLink>
                </p>
                <p style={{ margin: '0 0 0.25rem', color: '#4a5668' }}>
                  {loc.address}
                </p>
                <p style={{ margin: '0 0 0.5rem' }}>
                  <a href={`tel:${loc.tel}`} style={{ color: '#c59d3c' }}>
                    {loc.phone}
                  </a>
                </p>
                <a
                  href={loc.maps}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '0.4rem 1rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                    color: '#1d1302',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                  }}
                >
                  Get Directions
                </a>
              </div>
            ))}
            <p>Call <a href="tel:6313151400">631-315-1400</a> for scheduling at any NorthStar office.</p>
            <p>
              <strong>Hours:</strong>
              <br />
              Mon-Sat: 9am-8pm | Sunday: By appointment
            </p>
            <BrooklynNotice />
          </div>
          <div className="page-section">
            <p className="page-kicker">Directions</p>
            <h2>Getting Here</h2>
            <p>
            Briarwood: Accessible by E and F subway lines (Briarwood/Van Wyck Blvd station). Public parking garage nearby. New York: Accessible by the 6 train (33rd St) and M/N/Q/R/W trains (34th St - Herald Square). Public parking garage on 34th Street. Commack: Free on-site parking. Easily accessible from the Northern State Parkway.
            </p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                marginTop: '0.75rem',
              }}
            >
              <a
                href="https://maps.google.com/?q=139-12+84th+Drive+Suite+1G+Briarwood+NY"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.5rem 1.2rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                  color: '#1d1302',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                }}
              >
                Briarwood, NY → Maps
              </a>
              <a
                href="https://maps.google.com/?q=333+East+34th+Street+Suite+M1+New+York+NY+10016"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.5rem 1.2rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                  color: '#1d1302',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                }}
              >
                New York, NY → Maps
              </a>
              <a
                href="https://maps.google.com/?q=283+Commack+Road+Suite+130+Commack+NY+11725"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.5rem 1.2rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                  color: '#1d1302',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                }}
              >
                Commack, NY → Maps
              </a>
            </div>
          </div>
        </div>

        {/* Form column */}
        <div className="page-section" id="consultation">
          <p className="page-kicker">Get in Touch</p>
          <h2>Request a Consultation</h2>
          <p>{preferredOffice ? `Selected office: ${preferredOffice.name}, ${preferredOffice.street}. You can choose a different office below.` : 'Choose your preferred office below.'} Our team will contact you to discuss scheduling.</p>

          {formState.succeeded ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <p style={{ fontSize: '2.5rem' }}>🌟</p>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: '#07111c',
                }}
              >
                Message Received!
              </h3>
              <p style={{ color: '#5a6a7e' }}>
                Thank you for reaching out. Dr. Kampf's team will be in touch
                with you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleFormspreeSubmit}
              style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                }}
              >
                <label
                  style={{
                    display: 'grid',
                    gap: '0.3rem',
                    fontSize: '0.88rem',
                    color: '#4a5668',
                  }}
                >
                  First Name
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Jane"
                    required
                    style={{
                      padding: '0.7rem 1rem',
                      borderRadius: '0.6rem',
                      border: '1px solid #dde3ed',
                      fontSize: '0.95rem',
                    }}
                  />
                </label>
                <label
                  style={{
                    display: 'grid',
                    gap: '0.3rem',
                    fontSize: '0.88rem',
                    color: '#4a5668',
                  }}
                >
                  Last Name
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Smith"
                    required
                    style={{
                      padding: '0.7rem 1rem',
                      borderRadius: '0.6rem',
                      border: '1px solid #dde3ed',
                      fontSize: '0.95rem',
                    }}
                  />
                </label>
              </div>
              <label
                style={{
                  display: 'grid',
                  gap: '0.3rem',
                  fontSize: '0.88rem',
                  color: '#4a5668',
                }}
              >
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="jane@example.com"
                  required
                  style={{
                    padding: '0.7rem 1rem',
                    borderRadius: '0.6rem',
                    border: '1px solid #dde3ed',
                    fontSize: '0.95rem',
                  }}
                />
                <ValidationError
                  field="email"
                  prefix="Email"      
                  errors={formState.errors}
                  style={{ color: '#dc2626', fontSize: '0.82rem' }}
                />
              </label>
              <label
                style={{
                  display: 'grid',
                  gap: '0.3rem',
                  fontSize: '0.88rem',
                  color: '#4a5668',
                }}
              >
                Phone
                <input
                  type="tel"
                  name="phone"
                  placeholder="(555) 000-0000"
                  style={{
                    padding: '0.7rem 1rem',
                    borderRadius: '0.6rem',
                    border: '1px solid #dde3ed',
                    fontSize: '0.95rem',
                  }}
                />
              </label>
              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.88rem', color: '#4a5668' }}>
                Preferred office
                <select name="location" key={preferredOffice?.id} defaultValue={preferredOffice?.name ?? ''} style={{ padding: '0.7rem 1rem', borderRadius: '0.6rem', border: '1px solid #dde3ed', fontSize: '0.95rem' }}>
                  <option value="">No preference</option>
                  {activeOffices.map(office => <option key={office.id} value={office.name}>{office.name}</option>)}
                </select>
              </label>
              <label
                style={{
                  display: 'grid',
                  gap: '0.3rem',
                  fontSize: '0.88rem',
                  color: '#4a5668',
                }}
              >
                Message
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="I'd like to learn more about..."
                  style={{
                    padding: '0.7rem 1rem',
                    borderRadius: '0.6rem',
                    border: '1px solid #dde3ed',
                    fontSize: '0.95rem',
                    resize: 'vertical',
                  }}
                />
                <ValidationError
                  field="message"
                  prefix="Message"
                  errors={formState.errors}
                  style={{ color: '#dc2626', fontSize: '0.82rem' }}
                />
              </label>
              <button
                type="submit"
                disabled={formState.submitting}
                style={{
                  padding: '0.85rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                  color: '#1d1302',
                  fontWeight: 700,
                  fontSize: '1rem',
                  border: 'none',
                  cursor: formState.submitting ? 'not-allowed' : 'pointer',
                  opacity: formState.submitting ? 0.7 : 1,
                }}
              >
                {formState.submitting ? 'Sending…' : 'Submit Inquiry'}
              </button>
              <p style={{ color: '#5a6a7e', fontSize: '0.85rem', margin: 0 }}>
                Your message goes directly to the NorthStar team. Please avoid including sensitive medical information. See our{' '}
                <SiteLink href="/patient-forms/hipaa/">Notice of Privacy Practices</SiteLink>.
              </p>
            </form>
          )}
        </div>
      </div>
    </PageLayout>
  );
}

// ─── Locations ───────────────────────────────────────────────────────────────
export function LocationsPage() {
  const locations = [
    {
      id: 'briarwood', name: 'Briarwood, NY',
      address: '139-12 84th Drive, Suite 1G',
      city: 'Briarwood, NY 11435',
      phone: '631-315-1400',
      tel: '6313151400',
      maps: 'https://maps.google.com/?q=139-12+84th+Drive+Suite+1G+Briarwood+NY+11435',
      parking: 'Accessible by E and F subway lines (Briarwood/Van Wyck Blvd station). Public parking garage available nearby.',
      hours: 'Mon-Sat: 9am-8pm | Sunday: By appointment',
    },
    {
      id: 'manhattan', name: 'New York, NY',
      address: '333 East 34th Street, Suite M1',
      city: 'New York, NY 10016',
      phone: '631-315-1400',
      tel: '6313151400',
      maps: 'https://maps.google.com/?q=333+East+34th+Street+Suite+M1+New+York+NY+10016',
      parking: 'Accessible by the 6 train (33rd St station) and M/N/Q/R/W trains (34th St - Herald Square). Public parking garage on 34th Street.',
      hours: 'Mon-Sat: 9am-8pm | Sunday: By appointment',
    },
    {
      id: 'commack', name: 'Commack, NY',
      address: '283 Commack Road, Suite 130',
      city: 'Commack, NY 11725',
      phone: '631-315-1400',
      tel: '6313151400',
      maps: 'https://maps.google.com/?q=283+Commack+Road+Suite+130+Commack+NY+11725',
      parking: 'Free on-site parking available. Easily accessible from the Northern State Parkway.',
      hours: 'Mon-Sat: 9am-8pm | Sunday: By appointment',
    },
  ];

  return (
    <PageLayout
      kicker="Our Offices"
      title="Locations"
      subtitle="NorthStar Implant Dentistry serves patients across three convenient locations in the New York area, with a Brooklyn office coming soon."
    >
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {locations.map((loc) => (
          <div
            key={loc.name}
            className="page-section"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '2rem',
              alignItems: 'start',
            }}
          >
            <div>
              <p className="page-kicker">{loc.city}</p>
              <h2><SiteLink href={`/locations/${loc.id}/`}>{loc.name} →</SiteLink></h2>
              <p>
                <strong>Address:</strong>
                <br />
                {loc.address}
                <br />
                {loc.city}
              </p>
              <p>
                <strong>Phone:</strong>
                <br />
                <a href={`tel:${loc.tel}`} style={{ color: '#c59d3c' }}>
                  {loc.phone}
                </a>
              </p>
              <p>
                <strong>Hours:</strong>
                <br />
                {loc.hours}
              </p>
              <a
                href={loc.maps}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-block',
                  marginTop: '0.75rem',
                  padding: '0.6rem 1.4rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                  color: '#1d1302',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                }}
              >
                Get Directions
              </a>
            </div>
            <div>
              <p>
                <strong>Parking &amp; Access:</strong>
              </p>
              <p>{loc.parking}</p>
            </div>
          </div>
        ))}
        <BrooklynNotice />
      </div>
    </PageLayout>
  );
}

// ─── Patient Forms ────────────────────────────────────────────────────────────
export function PatientFormsPage() {
  const forms = [
    {
      title: 'New Patient Registration & Health History',
      icon: '📋',
      description: 'Complete one packet for your first visit, including registration, dental history and medical history. Download the fillable PDF or prepare it online, then print and bring it to your appointment.',
      fields: ['Patient & Contact Information', 'Insurance Information', 'Dental History & Concerns', 'Medical History', 'Medications & Allergies', 'Consent for Care & Financial Policy'],
    },
    {
      title: 'The NS UPFRONT™ Contract (Financial Policy)',
      icon: '📝',
      description:
        'The NS UPFRONT™ Contract brings our financial policy and mutual commitments together in one place. Review fees, insurance coordination, payment options, and the responsibilities of both our practice and our patients before your visit.',
      fields: [
        'Treatment Plan Agreement',
        'Fee Disclosure',
        'Insurance Assignment of Benefits',
        'Co-Payment Policy',
        'Payment Plan Options',
        'Cancellation Policy',
        'Outstanding Balance Policy',
        'Accepted Payment Methods',
        'Patient Responsibilities',
        'Practice Responsibilities',
        'Communication Expectations',
        'Right to Modify Treatment',
      ],
    },
    {
      title: 'Consent Forms',
      icon: '✅',
      description:
        'Informed consent forms are required before any surgical or procedural treatment. Please read carefully and ask any questions before signing.',
      fields: [
        'Surgical Consent',
        'Anesthesia / Sedation Consent',
        'Implant Placement Consent',
        'Extraction Consent',
        'Risks & Alternatives Acknowledgment',
        'Post-Operative Instructions Acknowledgment',
      ],
    },
    {
      title: 'HIPAA Policy',
      icon: '🔒',
      description:
        'Your privacy is our priority. Our HIPAA Notice of Privacy Practices explains how your personal health information is collected, used, and protected.',
      fields: [
        'Notice of Privacy Practices',
        'Acknowledgment of Receipt',
        'Confidential Communications',
        'Personal Representative Rights',
        'Right to Access Records',
        'Complaint Procedures',
      ],
    },
  ];

  return (
    <PageLayout
      kicker="Patient Resources"
      title="Patient Forms"
      subtitle="Please complete the following forms prior to your visit. If you have any questions, don't hesitate to call our office."
    >
      <div style={{ display: 'grid', gap: '2rem' }}>
        {forms.map((form) => (
          <div
            key={form.title}
            id={form.title === 'Consent Forms' ? 'consent-forms' : form.title === 'New Patient Registration & Health History' ? 'new-patient-forms' : form.title === 'The NS UPFRONT™ Contract (Financial Policy)' ? 'financial-policy' : undefined}
            className="page-section"
            style={{ borderLeft: '4px solid #c59d3c', paddingLeft: '1.5rem' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.5rem',
              }}
            >
              <span style={{ fontSize: '2rem' }}>{form.icon}</span>
              <h2 style={{ margin: 0 }}>{form.title}</h2>
            </div>
            <p style={{ marginBottom: '1rem' }}>{form.description}</p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '0.5rem',
                marginBottom: '1.25rem',
              }}
            >
              {(form.title === 'Consent Forms' ? [] : form.fields).map((field) => (
                <div
                  key={field}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '0.6rem',
                    background: 'rgba(197,157,60,0.07)',
                    border: '1px solid rgba(197,157,60,0.2)',
                    fontSize: '0.88rem',
                    color: '#4a5668',
                  }}
                >
                  <span style={{ color: '#c59d3c', fontWeight: 700 }}>·</span>{' '}
                  {field}
                </div>
              ))}
            </div>
            {form.title === 'New Patient Registration & Health History' ? <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="/forms/consents/NorthStar_New_Patient_Packet_Fillable.pdf" download style={{ padding: '0.7rem 1.3rem', background: '#f1d58e', color: '#182f44', borderRadius: '999px', fontWeight: 700 }}>Download Updated Fillable PDF</a>
              <a href="/patient-forms/new-patient/" style={{ padding: '0.7rem 1.3rem', border: '1px solid #96701f', color: '#694e15', borderRadius: '999px', fontWeight: 700 }}>Read & Fill Out Online</a>
              <p style={{ width: '100%', color: '#4a5668', margin: 0 }}>Your online entries stay on this page and are not submitted to the practice. Print or save your completed packet, then bring it to your appointment.</p>
            </div> : form.title === 'Consent Forms' ? <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                {title: 'Full-Arch Implant Treatment (All-on-X)', slug: 'all-on-x', file: 'NorthStar_AllOnX_FullArch_Consent_Fillable.pdf', pages: 5},
                {title: 'Patient-Specific / Subperiosteal Implant', slug: 'subperiosteal', file: 'NorthStar_Subperiosteal_PSI_Consent_Fillable.pdf', pages: 5},
                {title: 'General Oral Surgery Procedures', slug: 'oral-surgery', file: 'NorthStar_Oral_Surgery_Consent_Fillable.pdf', pages: 4},
              ].map(consent => <div key={consent.slug} style={{ padding: '1rem', border: '1px solid #d5dce3', borderRadius: '0.75rem' }}>
                <h3 style={{ marginTop: 0 }}>{consent.title}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a href={'/forms/consents/' + consent.file} download style={{ padding: '0.65rem 1rem', background: '#f1d58e', color: '#182f44', borderRadius: '999px', fontWeight: 700 }}>Download Fillable PDF</a>
                  <a href={'/patient-forms/consent/' + consent.slug + '/'} style={{ padding: '0.65rem 1rem', border: '1px solid #96701f', color: '#694e15', borderRadius: '999px', fontWeight: 700 }}>Read & Fill Out Online</a>
                </div>
                <p style={{ color: '#4a5668', marginBottom: 0 }}>{consent.pages} pages. Complete, print and bring to your appointment for review with your clinician.</p>
              </div>)}

              <p style={{ color: '#4a5668' }}>Online entries are not submitted to the practice. Sign after discussing your treatment and questions with your clinician.</p>
            </div> : form.title === 'HIPAA Policy' ? <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="/forms/northstar-hipaa-notice-and-acknowledgment.pdf" download style={{ padding: '0.7rem 1.3rem', background: '#f1d58e', color: '#182f44', borderRadius: '999px', fontWeight: 700 }}>Download Fillable PDF</a>
              <a href="/patient-forms/hipaa/" style={{ padding: '0.7rem 1.3rem', border: '1px solid #96701f', color: '#694e15', borderRadius: '999px', fontWeight: 700 }}>Read Notice & Fill Out Online</a>
              <p style={{ width: '100%', color: '#4a5668', margin: 0 }}>Complete in your browser, print, sign and bring to your appointment. Entries are not submitted online. This acknowledgment does not authorize release of records.</p>
            </div> : <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                style={{
                  padding: '0.55rem 1.3rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
                  color: '#1d1302',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                📄 Download Form
              </button>
              <button
                style={{
                  padding: '0.55rem 1.3rem',
                  borderRadius: '999px',
                  background: 'transparent',
                  color: '#c59d3c',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  border: '1px solid rgba(197,157,60,0.5)',
                  cursor: 'pointer',
                }}
              >
                ✏️ Fill Out Online
              </button>
            </div>}
          </div>
        ))}
      </div>

      <div
        className="page-section"
        style={{
          marginTop: '2rem',
          textAlign: 'center',
          padding: '2rem',
          background: 'rgba(197,157,60,0.06)',
          borderRadius: '1.5rem',
          border: '1px solid rgba(197,157,60,0.2)',
        }}
      >
        <p
          style={{
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: '0.5rem',
          }}
        >
          Need help completing your forms?
        </p>
        <p style={{ color: '#4a5668', marginBottom: '1rem' }}>
          Our team is happy to assist you. Call our team to discuss your preferred location
          or stop by the office.
        </p>
        <a
          href="/contact"
          style={{
            display: 'inline-block',
            padding: '0.65rem 1.8rem',
            borderRadius: '999px',
            background: 'linear-gradient(135deg,#f4d88c,#d1a245)',
            color: '#1d1302',
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          Contact Us
        </a>
      </div>
    </PageLayout>
  );
}

// ─── Procedure Detail Pages ───────────────────────────────────────────────────
export function ToothExtractionsPage() {
  return (
    <PageLayout
      kicker="Surgical Care"
      title="Tooth Extractions"
      subtitle="Safe, precise removal of damaged or problematic teeth with a focus on comfort and healing."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          Tooth extraction is the careful removal of a tooth from its socket in
          the jawbone. While our goal is always to preserve natural teeth
          whenever possible, extraction becomes necessary when a tooth is too
          damaged or decayed to be saved, is causing overcrowding, or poses a
          risk to surrounding teeth and bone. At NorthStar Implant Dentistry,
          extractions are performed with surgical precision, minimizing trauma
          to the surrounding tissue to optimize healing and prepare the site for
          future restoration.
        </p>
        <p>
          Common reasons for extraction include severe decay, advanced
          periodontal disease, a broken or fractured tooth that cannot be
          repaired, or teeth that are blocking the proper eruption of other
          teeth. In many cases, extraction is the first step in a broader
          treatment plan that includes dental implants or other restorative
          options.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Your treatment begins with a comprehensive consultation and cone beam
          CT imaging to evaluate the tooth, surrounding bone, and nearby
          anatomical structures. Local anesthesia is administered to ensure you
          are completely comfortable throughout the procedure. For more complex
          cases — such as impacted or broken teeth — sedation options are
          available.
        </p>
        <p>
          The extraction itself is performed using specialized instruments
          designed to gently loosen and remove the tooth while preserving as
          much surrounding bone as possible. Following removal, the socket is
          thoroughly cleaned and prepared. Depending on your treatment plan,
          bone grafting material may be placed at the same visit to maintain
          bone volume for a future implant. Most patients experience mild
          soreness for a few days, which is well managed with prescribed or
          over-the-counter pain relief.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          Most extraction sites heal fully within a few weeks, with bone
          remodeling continuing over several months. Following post-operative
          instructions — including soft diet, proper oral hygiene, and avoiding
          smoking — significantly improves healing outcomes. When extraction is
          combined with ridge preservation or bone grafting, patients are well
          positioned for a successful implant placement once healing is
          complete. Our team will monitor your recovery closely and guide you
          through each stage of your treatment plan.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you have been told a tooth needs to be removed — or if you are
          experiencing significant pain, swelling, or damage — we encourage you
          to schedule a consultation with our team. At NorthStar, we take the
          time to thoroughly evaluate your situation, explain all of your
          options, and ensure you feel confident and informed every step of the
          way. Your comfort and long-term oral health are our highest
          priorities.
        </p>
      </div>
    </PageLayout>
  );
}
export function BoneGraftingPage() {
  return (
    <PageLayout
      kicker="Foundation Building"
      title="Bone & Sinus Grafting"
      faqs={boneGraftingFaqs}
      subtitle="Building and preserving bone for dental implants with bone grafting, socket preservation, and sinus augmentation."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>What Is Bone Grafting?</h2>
        <p>
          Bone grafting is a surgical procedure that rebuilds or augments areas
          of the jaw where bone has been lost or is insufficient to support a
          dental implant. When a tooth is lost, the surrounding jawbone begins
          to deteriorate almost immediately — a process called resorption.
          Without the stimulation provided by a tooth root, the bone gradually
          shrinks in both height and width. Over time, this bone loss can make
          implant placement impossible using conventional techniques, and can
          even alter the shape of the face and jaw.
        </p>
        <p>
          Bone grafting reverses this process by introducing graft material into
          the deficient area, stimulating the body's natural healing response
          and encouraging new bone cells to grow. Once the graft has matured and
          integrated — a process that typically takes three to six months — the
          site is ready to receive a dental implant with the strength and
          stability needed for long-term success. At NorthStar Implant
          Dentistry, bone grafting is performed with surgical precision using
          the most advanced materials and techniques available, always with the
          long-term implant outcome firmly in mind.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Who Needs a Bone Graft?</p>
        <h2>Common Reasons for Bone Loss</h2>
        <div className="page-card-grid">
          {[
            {
              title: 'Tooth Extraction',
              body: 'Bone loss begins within days of a tooth being removed. Without a socket preservation graft placed at the time of extraction, significant volume can be lost within the first few months — often making a future implant impossible without additional grafting.',
            },
            {
              title: 'Long-Term Missing Teeth',
              body: 'Patients who have been missing teeth for months or years — whether with or without a denture — typically experience progressive bone resorption at the site. The longer the tooth has been missing, the more bone is usually lost.',
            },
            {
              title: 'Gum Disease (Periodontitis)',
              body: 'Advanced gum disease destroys the bone that supports the teeth. Even after the infection is treated, the resulting bone defects often require grafting before implants can be placed.',
            },
            {
              title: 'Trauma or Injury',
              body: 'Accidents, fractures, or infections can result in localized bone loss that requires reconstruction before functional and aesthetic restoration is possible.',
            },
            {
              title: 'Failed Implants',
              body: 'When an implant fails — due to infection, improper placement, or other causes — it often leaves a defect in the bone that must be grafted before a replacement implant can be attempted.',
            },
            {
              title: 'Congenital Deficiency',
              body: 'Some patients are born with areas of underdeveloped bone in the jaw. Grafting can address these deficiencies and create viable implant sites where none previously existed.',
            },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <p className="page-kicker">Types of Graft Material</p>
        <h2>What Is Used to Rebuild the Bone?</h2>
        <p>
          Not all bone grafts are the same — the type of material used depends
          on the size and location of the defect, the patient's medical history,
          and the specific goals of treatment. At NorthStar, we select graft
          materials carefully based on clinical evidence and the individual
          needs of each patient.
        </p>
        <div className="page-card-grid">
          {[
            {
              title: 'Autograft (Your Own Bone)',
              body: "Bone harvested from the patient's own body — typically from the chin, jaw, or hip — is considered the gold standard because it contains living bone cells and natural growth factors. It integrates most predictably but requires a second surgical site.",
            },
            {
              title: 'Allograft (Donor Bone)',
              body: 'Processed bone from a human donor, obtained from a certified bone bank. Allografts are rigorously screened and sterilized for safety. They eliminate the need for a donor site and are one of the most commonly used graft materials in implant dentistry.',
            },
            {
              title: 'Xenograft (Animal-Derived Bone)',
              body: 'Most commonly derived from bovine (cow) sources, xenografts are processed to remove all organic material, leaving only the mineral scaffold. They serve as an excellent framework that the body gradually replaces with its own bone over time.',
            },
            {
              title: 'Alloplast (Synthetic Bone)',
              body: 'Man-made materials — including hydroxyapatite, calcium phosphate, and bioactive glass — that mimic the mineral composition of natural bone. They are an excellent option for patients who prefer to avoid human or animal-derived products.',
            },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section" id="ridge-preservation">
        <p className="page-kicker">Preserving Bone After Extraction</p>
        <h2>Ridge &amp; Socket Preservation</h2>
        <p>
          Ridge preservation, also called socket preservation, is performed at
          the time of a tooth extraction to help maintain the shape and volume
          of the jawbone for a future implant. After the tooth is removed, the
          socket is cleaned and prepared, graft material is placed into the
          space left by the root, and a collagen membrane or similar covering
          may be used to protect the site during healing.
        </p>
        <p>
          Preserving the socket can help limit bone shrinkage and may reduce the
          extent of additional grafting needed later. The gum tissue heals
          before the underlying graft has fully matured, so surface healing
          alone does not mean the site is ready for an implant. We reassess the
          bone and plan implant timing around your individual healing progress.
        </p>
      </div>

      <div className="page-section" id="sinus-augmentation">
        <p className="page-kicker">Preparing the Upper Back Jaw</p>
        <h2>Sinus Lifts &amp; Sinus Augmentation</h2>
        <p>
          A sinus lift, also called sinus augmentation, develops bone in the
          upper jaw near the molars and premolars when there is not enough bone
          height beneath the maxillary sinus to support an implant. After teeth
          have been missing for some time, the supporting bone can shrink and
          the sinus can extend downward, leaving less room for implant placement.
        </p>
        <p>
          In a lateral-window sinus lift, a small opening provides access to
          gently elevate the sinus lining and place graft material beneath it.
          Some patients can have an implant placed at the same appointment;
          others need the graft to heal first. Your 3D imaging, available bone,
          and treatment goals help determine the approach and timing.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Watch & Learn</p>
        <h2>Bone Grafting in Action</h2>
        <p>
          Watch the video below for a closer look at the bone grafting process
          and what it means for your implant journey.
        </p>
        <BoneGraftingVideo />
      </div>

      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Your bone grafting journey begins with a comprehensive evaluation
          including cone beam CT (3D) imaging to precisely measure the amount of
          bone available, identify the extent of the deficiency, and plan the
          most appropriate grafting approach. This imaging is essential — it
          allows Dr. Kampf to design a surgical plan that maximizes bone volume
          at the implant site while minimizing trauma to surrounding tissues.
        </p>
        <p>
          The procedure itself is performed under local anesthesia, with IV
          sedation available for patients who prefer to be relaxed and unaware
          during surgery. A small incision is made in the gum to expose the
          underlying bone, and the graft material is carefully placed and
          secured within the defect. In many cases, a membrane — a thin barrier
          made of collagen or titanium — is placed over the graft to protect it
          and guide bone growth. The gum tissue is then closed over the site
          with sutures.
        </p>
        <p>
          Healing varies depending on the size of the graft. Smaller socket
          preservation grafts may be ready for implant placement in as little as
          three to four months. Larger block grafts or sinus augmentations may
          require six to nine months of healing before the bone is mature enough
          to support an implant. During this healing period, our team monitors
          your progress with follow-up imaging and clinic visits to confirm
          integration is proceeding as planned.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Recovery</p>
        <h2>After the Procedure</h2>
        <p>
          Most patients experience mild to moderate soreness and swelling in the
          first three to five days following bone grafting, which is well
          managed with prescribed or over-the-counter pain relief and cold
          compresses. A soft diet is recommended for the first week, and
          strenuous physical activity should be avoided for several days. It is
          important not to disturb the graft site — avoid smoking, using straws,
          or pressing on the area with your tongue or finger.
        </p>
        <p>
          Our team provides detailed written post-operative instructions and is
          available by phone throughout your recovery. A follow-up visit is
          typically scheduled one to two weeks after surgery to check healing,
          remove sutures if needed, and answer any questions. Cone beam CT
          imaging will be taken at the appropriate interval to confirm the graft
          has matured before implant placement is scheduled.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Sinus-Specific Recovery</p>
        <h2>Protecting the Sinus Graft</h2>
        <p>
          After sinus augmentation, you will also receive instructions to help
          protect the sinus lining while it heals, including avoiding forceful
          nose blowing and sneezing with your mouth closed. Follow the specific
          precautions and follow-up schedule provided for your procedure.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Success</h2>
        <p>
          When performed by an experienced surgeon using high-quality materials,
          bone grafting has a high success rate and provides a reliable
          foundation for implant placement. Grafted bone that fully integrates
          is functionally equivalent to native bone — it supports implants with
          the same stability and longevity as naturally abundant bone. The key
          to long-term success is patience during healing, adherence to
          post-operative instructions, and precise timing of implant placement
          once the graft has matured.
        </p>
        <p>
          At NorthStar, we view bone grafting not as an obstacle but as an
          opportunity — a way to restore what was lost and make life-changing
          implant dentistry possible for patients who might otherwise have been
          told it was not an option. We take pride in the care and precision
          with which we approach every graft, because we know that the
          foundation we build today determines the stability and longevity of
          the implant that follows.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Ready to Take the Next Step?</p>
        <h2>Schedule a Bone &amp; Sinus Grafting Consultation</h2>
        <p>
          If you have been told you need a bone graft before implants — or if
          you are concerned about bone loss at the site of a missing tooth — we
          encourage you to schedule a consultation with our team. Dr. Kampf will
          evaluate your specific situation using advanced 3D imaging, explain
          your options clearly and honestly, and work with you to develop a
          treatment plan that gives your implant the strongest possible
          foundation. Contact NorthStar Implant Dentistry today to get started.
        </p>
      </div>
    </PageLayout>
  );
}
export function SinusLiftsPage() {
  return (
    <PageLayout
      kicker="Advanced Preparation"
      title="Sinus Lifts"
      subtitle="Creating the space needed for upper jaw implants through precise sinus augmentation."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          A sinus lift, also known as sinus augmentation, is a surgical
          procedure that adds bone to the upper jaw in the area of the molars
          and premolars. It is one of the most common procedures performed prior
          to placing dental implants in the upper jaw, where bone volume is
          often insufficient due to the proximity of the maxillary sinus — a
          large air-filled cavity located just above the back teeth.
        </p>
        <p>
          When teeth in the upper back jaw have been missing for some time, the
          bone that once supported them deteriorates, and the sinus cavity can
          expand downward into the space previously occupied by the tooth roots.
          This leaves too little bone height to safely anchor an implant. A
          sinus lift resolves this by grafting new bone material into the sinus
          floor, creating a stable foundation for implant placement.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          The procedure begins with detailed 3D cone beam CT imaging to
          precisely measure available bone height and map the anatomy of your
          sinus. During the procedure, a small window is made in the lateral
          wall of the sinus, and the sinus membrane is gently lifted upward.
          Bone graft material — which may be your own bone, donor bone, or a
          synthetic substitute — is then carefully packed into the space created
          beneath the elevated membrane.
        </p>
        <p>
          The procedure is performed under local anesthesia, with sedation
          available for patient comfort. Healing time typically ranges from four
          to nine months, after which the grafted bone is ready to support
          implant placement. Some patients with adequate existing bone may be
          able to have implants placed simultaneously at the time of the sinus
          lift. Our surgeons will determine the best approach based on your
          individual anatomy and treatment goals.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          Sinus lift procedures have a high success rate and have made implant
          dentistry possible for countless patients who were previously told
          they lacked sufficient bone. With proper healing and oral hygiene, the
          grafted bone integrates fully and provides a durable platform for
          implants that can last a lifetime. Patients are advised to avoid
          blowing their nose forcefully, sneezing with their mouth closed, or
          using straws during the early healing phase to protect the sinus
          membrane while it heals.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you have been told you do not have enough bone for upper jaw
          implants, a sinus lift may be exactly the solution you need. Our team
          at NorthStar has extensive experience with sinus augmentation
          procedures and uses advanced imaging and surgical techniques to ensure
          precision and safety. Contact us to schedule a comprehensive
          evaluation and learn whether this procedure is right for you.
        </p>
      </div>
    </PageLayout>
  );
}
export function ImplantPlacementPage() {
  return (
    <PageLayout
      kicker="Precision Surgery"
      title="Implant Placement"
      subtitle="Guided surgical placement of titanium implants designed for long-term stability and function."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          Dental implant placement is a surgical procedure in which a small
          titanium post is precisely inserted into the jawbone to serve as an
          artificial tooth root. This post forms the foundation upon which a
          crown, bridge, or full-arch prosthesis is attached, restoring both the
          function and appearance of a natural tooth. Titanium is used because
          of its remarkable biocompatibility — over time, the implant fuses
          directly with the surrounding bone through a process called
          osseointegration, creating a stable and permanent anchor.
        </p>
        <p>
          Implants are widely considered the gold standard in tooth replacement.
          Unlike dentures or bridges, they do not rely on adjacent teeth for
          support, they preserve bone, and they function just like natural
          teeth. At NorthStar, implant placement is performed by surgeons with
          advanced training in implantology, using digital planning and guided
          techniques to achieve optimal positioning, angulation, and depth.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          The process begins with a thorough evaluation including cone beam CT
          imaging, which allows us to create a precise 3D map of your bone,
          nerves, and surrounding anatomy. Using this data, your surgeon
          digitally plans the exact placement of each implant before the
          procedure begins. In many cases, a surgical guide is fabricated to
          ensure the implant is placed with millimeter-level accuracy.
        </p>
        <p>
          On the day of surgery, local anesthesia and sedation options are
          provided for your comfort. A small incision is made in the gum, a
          precise channel is created in the bone, and the implant is gently
          seated into position. The gum tissue is then closed around the
          implant. Most patients are surprised by how minimal the discomfort is.
          A healing period of three to six months follows, during which the
          implant fuses with the bone. Once integration is confirmed,
          NorthStar will fit the final crown or prosthesis.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          Dental implants have a long-term success rate exceeding 95% in healthy
          patients. With proper oral hygiene and regular dental visits, implants
          can last decades — often a lifetime. Unlike natural teeth, the
          titanium implant itself cannot decay. Maintaining healthy gums around
          the implant through brushing, flossing, and professional cleanings is
          the key to long-term success. Our team provides detailed aftercare
          instructions and ongoing monitoring to protect your investment.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          Whether you are missing a single tooth or multiple teeth, dental
          implants may be the ideal solution for restoring your smile and
          quality of life. NorthStar Implant Dentistry provides evaluation,
          surgical placement, and the final implant restoration. Schedule a consultation
          today and take the first step toward a permanent, natural-looking
          smile.
        </p>
      </div>
    </PageLayout>
  );
}
export function RidgePreservationPage() {
  return (
    <PageLayout
      kicker="Protecting Your Bone"
      title="Ridge Preservation"
      subtitle="Maintaining bone structure after extraction to support future implant success."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          Ridge preservation — also called socket preservation — is a procedure
          performed immediately after a tooth extraction to prevent the natural
          bone loss that occurs when a tooth is removed. Without intervention,
          the jawbone begins to resorb (shrink) within days of an extraction,
          and significant volume can be lost within the first few months. This
          bone loss can compromise the ability to place a dental implant, affect
          the appearance of the smile, and alter facial contours over time.
        </p>
        <p>
          By placing bone graft material into the extraction socket at the time
          of removal, we maintain the shape and volume of the ridge so that it
          remains suitable for implant placement when the time comes. Ridge
          preservation is a straightforward, proactive step that significantly
          improves outcomes for patients who plan to have implants in the
          future.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Ridge preservation is typically performed at the same appointment as
          the tooth extraction. Once the tooth is removed, the socket is gently
          cleaned and prepared. A bone graft material — derived from human donor
          bone, animal-sourced bone, synthetic materials, or a combination — is
          packed into the socket to fill the void left by the tooth root. A
          collagen membrane or similar covering is often placed over the graft
          to protect it and promote healing.
        </p>
        <p>
          The procedure adds minimal time and discomfort to the extraction
          appointment. Healing of the soft tissue over the socket typically
          takes two to four weeks, while the bone graft matures and integrates
          over the following three to six months. Once healing is complete, the
          site is evaluated and implant placement can proceed with confidence.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          Studies consistently show that ridge preservation significantly
          reduces bone resorption following extraction, resulting in better bone
          volume and density at the implant site. Patients who undergo ridge
          preservation at the time of extraction often require less complex bone
          grafting procedures later and achieve more predictable implant
          outcomes. Recovery is similar to a standard extraction, and most
          patients return to normal activity within a few days.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you are facing a tooth extraction and are considering a dental
          implant in the future, ridge preservation is an important step we
          strongly recommend discussing at your consultation. At NorthStar, we
          plan each extraction with your long-term outcome in mind — ensuring
          that your bone is protected and your path to restoration is as smooth
          as possible. Contact us to learn more.
        </p>
      </div>
    </PageLayout>
  );
}
export function RestorativeCoordPage() {
  return (
    <PageLayout
      kicker="Team-Based Care"
      title="Restorative Coordination"
      subtitle="NorthStar provides implant surgery and your final replacement teeth."
    >
      <section className="page-section">
        <h2>One treatment plan from surgery to final teeth</h2>
        <p>NorthStar plans your implant surgery around the crown, bridge, or full-arch restoration you’ll receive. The team coordinates implant placement and the design of your final teeth from the start.</p>
      </section>
      <section className="page-section">
        <h2>Temporary teeth and healing</h2>
        <p>If temporary teeth are part of your plan, we’ll discuss the type of restoration and when it can be fitted. NorthStar checks your healing and confirms when you’re ready for the final restoration.</p>
      </section>
      <section className="page-section">
        <h2>Fitting your final teeth</h2>
        <p>NorthStar fits and delivers your final teeth, checks how they fit and meet when you bite, and explains how to care for them. If you already have a dentist, we can coordinate with their office as needed.</p>
        <p>Explore <SiteLink href="/dental-implants/">dental implants</SiteLink> or <SiteLink href="/full-arch/">full-arch treatment</SiteLink> to learn what the process may involve.</p>
      </section>
    </PageLayout>
  );
}
export function FullMouthReconPage() {
  return (
    <PageLayout
      kicker="Complete Restoration"
      title="Full Mouth Reconstruction"
      subtitle="Comprehensive rebuilding of function, health, and aesthetics across the entire mouth."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          Full mouth reconstruction is a comprehensive, coordinated treatment
          plan that addresses multiple dental problems simultaneously to restore
          the health, function, and appearance of the entire mouth. It is
          recommended for patients who have experienced extensive tooth loss,
          severe decay, advanced gum disease, significant wear from bruxism
          (teeth grinding), trauma, or a combination of these conditions.
        </p>
        <p>
          Unlike a single procedure, full mouth reconstruction is a carefully
          sequenced series of treatments — which may include extractions, bone
          grafting, implant placement, gum therapy, and restorative work —
          designed as a unified plan with a clear endpoint. At NorthStar, we
          coordinate the surgical and restorative phases so that
          every phase is executed in the right order, with the right techniques,
          to achieve a result that is not only beautiful but structurally sound
          and built to last.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Full mouth reconstruction begins with an in-depth evaluation that
          includes comprehensive imaging, bite analysis, periodontal assessment,
          and a detailed discussion of your goals and concerns. Based on this
          evaluation, a customized treatment plan is developed that outlines
          every procedure, the sequence in which they will be performed, the
          timeline, and the expected outcomes at each stage.
        </p>
        <p>
          Surgical phases — such as extractions, grafting, and implant placement
          — are typically completed first to establish the structural
          foundation. Once healing is confirmed, restorative work such as
          crowns, bridges, and implant-supported prostheses is completed.
          Throughout the process, patients are kept informed and supported, with
          sedation options available to ensure comfort at every appointment.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          The result of a well-executed full mouth reconstruction is
          transformative — patients experience dramatic improvements in their
          ability to chew, speak, and smile with confidence. Beyond aesthetics,
          reconstruction addresses the underlying functional and structural
          issues that were damaging the teeth and bone over time, preventing
          further deterioration. Long-term maintenance through consistent oral
          hygiene and regular professional care is essential to protecting the
          investment made in your smile.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If your dental health has reached a point where multiple teeth or the
          entire mouth requires attention, a full mouth reconstruction may be
          the comprehensive solution you have been looking for. NorthStar
          Implant Dentistry brings together the surgical expertise and
          collaborative coordination needed to guide you through this process
          with clarity, compassion, and skill. Contact us to schedule your
          consultation and begin the journey to a fully restored smile.
        </p>
      </div>
    </PageLayout>
  );
}
export function OralMedPathologyPage() {
  return (
    <PageLayout
      kicker="Diagnostic Care"
      title="Oral Medicine & Pathology — Biopsies"
      subtitle="Evaluation and biopsy services for oral lesions, soft tissue changes, and pathology screening."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          Oral medicine and pathology encompasses the diagnosis and management
          of diseases affecting the mouth, jaw, and surrounding structures. This
          includes the evaluation of unusual lesions, growths, discolorations,
          ulcers, or changes in the oral tissues that may require further
          investigation. Early detection of abnormal changes in the oral cavity
          is critical — many serious conditions, including oral cancer, are far
          more treatable when identified at an early stage.
        </p>
        <p>
          At NorthStar, our surgeons are trained to recognize, evaluate, and
          biopsy suspicious oral lesions. A biopsy involves removing a small
          sample of tissue from the area of concern and sending it to an oral
          pathology laboratory for microscopic analysis. This is the definitive
          way to determine whether a lesion is benign, pre-malignant, or
          malignant, and to guide appropriate treatment.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          The evaluation begins with a thorough clinical examination of your
          oral tissues, including the lips, tongue, cheeks, gums, palate, and
          floor of the mouth. If a lesion or abnormality is identified that
          warrants further investigation, a biopsy is recommended. The procedure
          is performed under local anesthesia and typically takes only a few
          minutes. A small tissue sample is carefully excised and sent to a
          board-certified oral pathologist for analysis.
        </p>
        <p>
          Results are typically available within one to two weeks. Our team will
          contact you promptly to discuss the findings and, if necessary,
          outline the next steps in your care. Most biopsies return benign
          results, but the peace of mind that comes from a confirmed diagnosis —
          and the life-saving potential of early detection when something is
          found — makes this a profoundly important step for patients with
          suspicious oral changes.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          For benign findings, patients are typically monitored over time to
          ensure the lesion does not change or recur. For pre-malignant or
          malignant findings, prompt referral and coordinated care with the
          appropriate specialists is arranged. Oral cancer survival rates are
          significantly higher when the disease is caught early — which is why
          routine oral cancer screening and prompt evaluation of any unusual
          oral changes are so important.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you or your dentist has noticed an unusual sore, growth,
          discoloration, or change in your oral tissues that has not resolved
          within two weeks, please do not delay in seeking an evaluation. At
          NorthStar, we take oral pathology seriously and are committed to
          providing thorough, compassionate diagnostic care. Contact us to
          schedule an appointment.
        </p>
      </div>
    </PageLayout>
  );
}
export function PreProstheticSurgPage() {
  return (
    <PageLayout
      kicker="Preparing Your Smile"
      title="Pre-Prosthetic Surgery"
      subtitle="Surgical preparation of the mouth to ensure optimal fit and comfort for prosthetic appliances."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          Pre-prosthetic surgery refers to a range of surgical procedures
          performed to prepare the mouth for the successful placement of a
          dental prosthesis — such as a denture, partial denture, or
          implant-supported restoration. The goal is to create an oral
          environment that provides optimal support, retention, and comfort for
          the prosthetic appliance.
        </p>
        <p>
          Common pre-prosthetic procedures include smoothing or reshaping the
          jawbone (alveoloplasty), removing excess or irregular gum tissue (soft
          tissue recontouring), eliminating bony protrusions (tori removal), and
          correcting the shape of the jaw ridges. These procedures ensure that
          the prosthesis fits properly, stays securely in place, and does not
          cause soreness or pressure points — all of which are critical to
          patient satisfaction and long-term oral health.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Pre-prosthetic surgery is typically performed under local anesthesia,
          with sedation available for patients who prefer additional comfort.
          The specific procedures performed depend on the condition of the bone
          and soft tissue and the type of prosthesis being planned. Procedures
          are generally straightforward and well-tolerated, with healing times
          ranging from a few weeks to a few months depending on the extent of
          the work performed.
        </p>
        <p>
          After surgery, the team checks how the tissue is healing and determines
          when impressions can be taken for the planned prosthesis. If another
          dentist is already involved in your care, NorthStar can coordinate
          the timing with that office.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          Patients who undergo pre-prosthetic surgery consistently report
          better-fitting, more comfortable prostheses. Poorly fitting dentures
          can cause significant pain, accelerate bone loss, and make eating and
          speaking difficult — outcomes that proper surgical preparation can
          prevent. Once healed, most patients adjust well to their prosthesis
          and enjoy a significant improvement in function, appearance, and
          confidence.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you are preparing to receive a denture or other prosthetic
          appliance, or if you are experiencing discomfort with an existing
          prosthesis, pre-prosthetic surgery may be the solution. Our team at
          NorthStar will evaluate your oral anatomy and work closely with your
          restorative provider to develop the most appropriate surgical plan.
          Contact us to schedule your consultation.
        </p>
      </div>
    </PageLayout>
  );
}
export function ImpactedTeethPage() {
  return (
    <PageLayout
      kicker="Surgical Exposure"
      title="Impacted / Unerupted Teeth"
      subtitle="Management of teeth that have failed to erupt properly through the gum tissue."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          An impacted tooth is one that has been unable to fully erupt into its
          proper position in the dental arch. While wisdom teeth are the most
          commonly impacted, canines and premolars can also become impacted —
          remaining partially or fully buried beneath the gum and bone. Left
          untreated, impacted teeth can cause pain, infection, damage to
          adjacent teeth, cyst formation, and misalignment of the bite.
        </p>
        <p>
          The management of impacted teeth — other than wisdom teeth — often
          involves a collaborative approach between the oral surgeon and an
          orthodontist. Rather than extracting the tooth, the goal is frequently
          to expose it surgically and guide it into its correct position in the
          arch through orthodontic treatment. This approach preserves a natural
          tooth that would otherwise be lost, maintaining the integrity of the
          bite and avoiding the need for future replacement.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Treatment begins with a comprehensive evaluation including cone beam
          CT imaging to determine the exact position, depth, and orientation of
          the impacted tooth and its relationship to adjacent teeth, nerves, and
          bone. If surgical exposure is planned, the procedure is performed
          under local anesthesia with sedation available for comfort.
        </p>
        <p>
          During the procedure, a small flap of gum tissue is opened to expose
          the crown of the impacted tooth. In cases where orthodontic guidance
          is planned, a small bracket and gold chain are bonded to the tooth
          before the flap is closed. The chain is attached to the orthodontic
          appliance, which applies gentle, continuous force to gradually guide
          the tooth into its proper position over the course of several months.
          In cases where the tooth cannot be saved, surgical removal is
          performed with the same careful, tissue-sparing technique used for
          other extractions.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          When surgical exposure and orthodontic guidance are successful, the
          result is a fully functional natural tooth in its correct position —
          an outcome that avoids the need for an implant or bridge and preserves
          the natural dentition. Success rates are highest when treatment is
          initiated at the appropriate time, which is why early evaluation by
          both an oral surgeon and orthodontist is recommended for children and
          adolescents with impacted canines or premolars.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you or your child has been told that a tooth is impacted or has
          failed to erupt, early evaluation is key. NorthStar Implant Dentistry
          provides expert surgical assessment and treatment of impacted teeth,
          working in close coordination with your orthodontist to develop the
          best possible plan. Contact us to schedule a consultation today.
        </p>
      </div>
    </PageLayout>
  );
}
export function MaxillaryExpansionPage() {
  return (
    <PageLayout
      kicker="Jaw Development"
      title="Maxillary Expansion — MARPE"
      subtitle="Miniscrew-assisted rapid palatal expansion for adult patients."
    >
      <div className="page-section">
        <p className="page-kicker">Overview</p>
        <h2>About This Procedure</h2>
        <p>
          MARPE — Miniscrew-Assisted Rapid Palatal Expansion — is an advanced
          technique that allows for non-surgical widening of the upper jaw
          (maxilla) in adult patients. Traditionally, palatal expansion was only
          reliably achievable in growing children and adolescents, whose
          midpalatal suture had not yet fully fused. In adults, the suture is
          typically fused, making conventional expanders ineffective without
          surgery.
        </p>
        <p>
          MARPE overcomes this limitation by using small titanium miniscrews
          that anchor directly into the palatal bone, providing the mechanical
          force needed to gradually separate the fused suture and widen the
          palate. This technique can correct narrow arches, improve nasal airway
          function, create space for crowded teeth, and enhance outcomes for
          orthodontic treatment — all without the need for a traditional
          surgical procedure called SARPE (surgically assisted rapid palatal
          expansion).
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          MARPE is a collaborative procedure performed in partnership with your
          orthodontist. The oral surgeon places four small miniscrews into the
          palatal bone under local anesthesia — a procedure that typically takes
          less than 30 minutes and is well tolerated. The orthodontist then
          attaches a custom-fabricated expander appliance to the miniscrews,
          which the patient activates by turning a small key each day according
          to the prescribed protocol.
        </p>
        <p>
          Over the course of several weeks to months, the palate gradually
          widens as the midpalatal suture is separated. A gap between the upper
          front teeth is a normal and expected sign that expansion is occurring.
          Once the desired width is achieved, the appliance is left in place for
          a consolidation period to allow new bone to form across the expanded
          suture before it is removed. Orthodontic treatment typically continues
          following expansion to align the teeth in the newly widened arch.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Care</h2>
        <p>
          MARPE has shown excellent results in adult patients who were
          previously considered poor candidates for palatal expansion. Benefits
          include improved nasal breathing, reduced sleep-disordered breathing
          symptoms in some patients, creation of space that eliminates the need
          for tooth extraction in orthodontic treatment, and improved facial
          balance. Results are stable when the expansion is followed by an
          appropriate consolidation period and proper orthodontic retention.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Ready to Learn More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you or your orthodontist are considering palatal expansion and have
          been told it is not possible due to your age, MARPE may be the
          solution. Our surgeons work in close partnership with orthodontic
          providers to evaluate candidacy, plan the procedure, and achieve
          outstanding outcomes. Contact NorthStar to schedule a consultation and
          learn more.
        </p>
      </div>
    </PageLayout>
  );
}
// ─── Specialized Circumstances Detail Pages ───────────────────────────────────

export function CantGetImplantsPage() {
  return (
    <PageLayout
      kicker="Don't Give Up on Your Smile"
      title="Dental Implants for Severe Bone Loss"
      faqs={boneLossFaqs}
      subtitle="If you’ve been told there isn’t enough bone for conventional implants, ask about an evaluation for grafting, remote anchorage implants, and other options."
      ctaLabel="Request a Consultation"
      ctaHref="/contact/#consultation"
    >
      <div className="page-section">
        <h2>Can I get dental implants if I have severe bone loss?</h2>
        <p>Some patients with severe upper-jaw bone loss may still have implant options. The examination, 3D imaging, and plan for the replacement teeth help determine whether conventional implants with grafting, zygomatic implants, or a removable option is appropriate.</p>
        <p><SiteLink href="/about/">Meet Dr. Peter Kampf</SiteLink>, who evaluates complex implant cases at NorthStar.</p>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/37698775/">Clinical reference: 2023 International Team for Implantology consensus on zygomatic implants</a>.</p>
        <p><SiteLink href="/full-arch/">Explore full-arch options</SiteLink> or <SiteLink href="/contact/">request an evaluation</SiteLink>.</p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Related Treatment</p>
        <h2>Sub-Periosteal Implants</h2>
        <div className="page-card-grid">
          <SiteLink href="/specialized/sub-periosteal-implant/" className="page-card">
            <h3>Sub-Periosteal Implants</h3>
            <p>Learn about custom implant frameworks designed to rest on the jawbone surface.</p>
            <span style={{ color: '#96701f', fontWeight: 600 }}>Explore Sub-Periosteal Implants →</span>
          </SiteLink>
        </div>
      </div>

      <div className="page-section">
        <p className="page-kicker">You May Have More Options Than You Think</p>
        <h2>When Conventional Implants Are Not Enough</h2>
        <p>
          Being told you are not a candidate for dental implants can be
          devastating — especially when you have been living with missing teeth,
          failing dentures, or a compromised smile for years. But what many
          patients do not realize is that a no from one provider is not
          necessarily the final answer. Advances in implant surgery over the
          past two decades have opened the door to solutions that did not exist
          a generation ago, and NorthStar Implant Dentistry
          evaluates patients with these concerns.
        </p>
        <p>
          The most common reason patients are told they cannot receive
          conventional implants is insufficient bone. When teeth are lost, the
          jawbone begins to resorb within weeks. Over months and years,
          significant bone volume can be lost. For these patients, standard
          implant placement is not feasible using conventional approaches — but
          that does not mean implants are impossible. Below are the six advanced
          remote anchorage techniques Dr. Kampf offers for patients who have
          been turned away elsewhere.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Technique 1 of 6</p>
        <h2>Zygomatic Implants</h2>
        <svg
          width="100%"
          viewBox="0 0 680 300"
          role="img"
          style={{
            display: 'block',
            margin: '1rem 0',
            maxWidth: '100%',
            overflowX: 'hidden' as const,
          }}
        >
          <title>Zygomatic implant cross-section</title>
          <desc>
            Long implant bypassing the deficient upper jaw and anchoring into
            the dense cheekbone.
          </desc>
          <defs>
            <marker
              id="a1"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>
          <ellipse
            cx="280"
            cy="110"
            rx="140"
            ry="90"
            fill="none"
            stroke="rgba(197,157,60,0.3)"
            strokeWidth="1.5"
          />
          <ellipse
            cx="270"
            cy="140"
            rx="55"
            ry="38"
            fill="rgba(100,160,220,0.1)"
            stroke="rgba(100,160,220,0.3)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text
            x="270"
            y="144"
            textAnchor="middle"
            style={{
              fontSize: '11px',
              fill: 'rgba(100,160,220,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Maxillary sinus
          </text>
          <rect
            x="180"
            y="185"
            width="200"
            height="16"
            rx="6"
            fill="rgba(197,157,60,0.15)"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="1"
          />
          <text
            x="280"
            y="197"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Severely resorbed ridge
          </text>
          <ellipse
            cx="390"
            cy="118"
            rx="52"
            ry="30"
            fill="rgba(197,157,60,0.2)"
            stroke="rgba(197,157,60,0.5)"
            strokeWidth="1.5"
          />
          <text
            x="390"
            y="122"
            textAnchor="middle"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Zygoma (cheekbone)
          </text>
          <line
            x1="242"
            y1="195"
            x2="366"
            y2="110"
            stroke="#c59d3c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="242"
            y1="195"
            x2="366"
            y2="110"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="226" y="201" width="32" height="16" rx="5" fill="#c59d3c" />
          <text
            x="242"
            y="213"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <line
            x1="368"
            y1="110"
            x2="460"
            y2="75"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="465"
            y="73"
            style={{
              fontSize: '12px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Anchors in zygoma
          </text>
          <text
            x="465"
            y="88"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            path varies with anatomy
          </text>
          <line
            x1="240"
            y1="195"
            x2="130"
            y2="235"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="125"
            y="234"
            textAnchor="end"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            45–55mm length
          </text>
          <text
            x="125"
            y="248"
            textAnchor="end"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            same-day teeth possible
          </text>
        </svg>
        <p>
          Zygomatic implants are long titanium implants — typically 35–55mm —
          that bypass the deficient upper jawbone entirely and anchor instead
          into the dense bone of the cheekbone (zygoma). Developed in the 1990s
          and now with decades of clinical evidence, they are one of the most
          proven solutions for patients with severe upper jaw bone loss. In many
          cases, a full fixed set of teeth can be delivered the same day as
          surgery. They may be used singly, in pairs, or in combination with
          pterygoid or trans-nasal implants for comprehensive full-arch
          rehabilitation.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Technique 2 of 6</p>
        <h2>Pterygoid Implants</h2>
        <svg
          width="100%"
          viewBox="0 0 680 270"
          role="img"
          style={{
            display: 'block',
            margin: '1rem 0',
            maxWidth: '100%',
            overflowX: 'hidden' as const,
          }}
        >
          <title>Pterygoid implant cross-section</title>
          <desc>
            Implant angled posteriorly past the sinus to anchor in the dense
            pterygoid plates behind the upper jaw.
          </desc>
          <defs>
            <marker
              id="a2"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>
          <rect
            x="150"
            y="155"
            width="250"
            height="16"
            rx="6"
            fill="rgba(197,157,60,0.15)"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="1"
          />
          <text
            x="275"
            y="167"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Atrophic upper jaw (maxilla)
          </text>
          <ellipse
            cx="270"
            cy="120"
            rx="80"
            ry="45"
            fill="rgba(100,160,220,0.08)"
            stroke="rgba(100,160,220,0.25)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text
            x="250"
            y="124"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(100,160,220,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            Maxillary sinus
          </text>
          <rect
            x="400"
            y="108"
            width="55"
            height="85"
            rx="8"
            fill="rgba(197,157,60,0.22)"
            stroke="rgba(197,157,60,0.55)"
            strokeWidth="1.5"
          />
          <text
            x="427"
            y="148"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Pterygoid
          </text>
          <text
            x="427"
            y="160"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            plates
          </text>
          <line
            x1="290"
            y1="163"
            x2="412"
            y2="130"
            stroke="#c59d3c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="290"
            y1="163"
            x2="412"
            y2="130"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="274" y="169" width="32" height="16" rx="5" fill="#c59d3c" />
          <text
            x="290"
            y="181"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <line
            x1="414"
            y1="130"
            x2="500"
            y2="90"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="505"
            y="88"
            style={{
              fontSize: '12px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Dense pterygoid bone
          </text>
          <text
            x="505"
            y="103"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            posterior anchorage
          </text>
          <text
            x="80"
            y="100"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Steep posterior angle
          </text>
          <text
            x="80"
            y="115"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            grafting assessed per case
          </text>
        </svg>
        <p>
          Pterygoid implants are placed at a steep posterior angle, passing
          through the tuberosity of the upper jaw and anchoring deep into the
          pterygoid plates — dense bony structures located behind the maxilla
          that are largely unaffected by the resorption that plagues the ridge.
          Often used bilaterally in combination with anterior or zygomatic
          implants, pterygoid implants are a key component of comprehensive
          full-arch rehabilitation for patients with severely atrophic upper
          jaws. They may reduce the need for posterior sinus grafting in selected
          cases. Grafting and the timing of teeth depend on the individual plan.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Technique 3 of 6</p>
        <h2>Trans-Nasal Implants</h2>
        <svg
          width="100%"
          viewBox="0 0 680 290"
          role="img"
          style={{
            display: 'block',
            margin: '1rem 0',
            maxWidth: '100%',
            overflowX: 'hidden' as const,
          }}
        >
          <title>Trans-nasal implant cross-section</title>
          <desc>
            Implant passing through the nasal cavity and anchoring in the
            frontal process of the maxilla near the nasal floor.
          </desc>
          <defs>
            <marker
              id="a3"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>
          <ellipse
            cx="290"
            cy="130"
            rx="72"
            ry="56"
            fill="rgba(100,160,220,0.1)"
            stroke="rgba(100,160,220,0.35)"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          <text
            x="290"
            y="134"
            textAnchor="middle"
            style={{
              fontSize: '11px',
              fill: 'rgba(100,160,220,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Nasal cavity
          </text>
          <rect
            x="185"
            y="178"
            width="210"
            height="16"
            rx="6"
            fill="rgba(197,157,60,0.15)"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="1"
          />
          <text
            x="290"
            y="190"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Severely atrophic premaxilla
          </text>
          <ellipse
            cx="218"
            cy="100"
            rx="30"
            ry="20"
            fill="rgba(197,157,60,0.25)"
            stroke="rgba(197,157,60,0.55)"
            strokeWidth="1.5"
          />
          <text
            x="218"
            y="104"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Frontal process
          </text>
          <text
            x="218"
            y="116"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            (nasal wall bone)
          </text>
          <line
            x1="266"
            y1="183"
            x2="228"
            y2="108"
            stroke="#c59d3c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="266"
            y1="183"
            x2="228"
            y2="108"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="250" y="189" width="32" height="16" rx="5" fill="#c59d3c" />
          <text
            x="266"
            y="201"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <line
            x1="225"
            y1="97"
            x2="130"
            y2="55"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="125"
            y="52"
            textAnchor="end"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            3–5mm apical anchorage
          </text>
          <text
            x="125"
            y="66"
            textAnchor="end"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            in nasal wall bone
          </text>
          <line
            x1="268"
            y1="185"
            x2="460"
            y2="235"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="465"
            y="238"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            22–25mm implant
          </text>
          <text
            x="465"
            y="252"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            traverses nasal cavity
          </text>
        </svg>
        <p>
          Trans-nasal implants are a recently developed technique for the
          severely atrophic premaxilla — the front portion of the upper jaw —
          where conventional implants are not feasible. The implant is inserted
          from the mouth, passes through the nasal cavity at a precise angle,
          and anchors in 3–5mm of dense bone at the frontal process of the
          maxilla. Trans-nasal implants are used in combination with zygomatic
          implants to support a full-arch restoration, reducing or eliminating
          the need for a quad-zygoma approach. They require careful CBCT-guided
          surgical planning and are performed only by surgeons with specific
          expertise in craniofacial anatomy.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Technique 4 of 6</p>
        <h2>Trans-Sinus / Tuberosity Implants</h2>
        <svg
          width="100%"
          viewBox="0 0 680 285"
          role="img"
          style={{
            display: 'block',
            margin: '1rem 0',
            maxWidth: '100%',
            overflowX: 'hidden' as const,
          }}
        >
          <title>Trans-sinus implant cross-section</title>
          <desc>
            Implant angled mesially from the ridge crest, traversing the
            maxillary sinus and achieving double bicortical anchorage at the
            nasal wall.
          </desc>
          <defs>
            <marker
              id="a4"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>
          <ellipse
            cx="280"
            cy="128"
            rx="100"
            ry="70"
            fill="rgba(100,160,220,0.1)"
            stroke="rgba(100,160,220,0.35)"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          <text
            x="280"
            y="132"
            textAnchor="middle"
            style={{
              fontSize: '12px',
              fill: 'rgba(100,160,220,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Maxillary sinus
          </text>
          <rect
            x="162"
            y="84"
            width="22"
            height="86"
            rx="5"
            fill="rgba(197,157,60,0.25)"
            stroke="rgba(197,157,60,0.55)"
            strokeWidth="1.5"
          />
          <text
            x="152"
            y="130"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
              transform: 'rotate(-90deg)',
              transformOrigin: '152px 130px',
            }}
          >
            Nasal wall
          </text>
          <rect
            x="160"
            y="188"
            width="240"
            height="16"
            rx="6"
            fill="rgba(197,157,60,0.15)"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="1"
          />
          <text
            x="280"
            y="200"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Ridge crest (insufficient bone)
          </text>
          <line
            x1="328"
            y1="194"
            x2="190"
            y2="110"
            stroke="#c59d3c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="328"
            y1="194"
            x2="190"
            y2="110"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="328"
            cy="194"
            r="5"
            fill="#c59d3c"
            stroke="white"
            strokeWidth="1.5"
          />
          <circle
            cx="190"
            cy="110"
            r="5"
            fill="#c59d3c"
            stroke="white"
            strokeWidth="1.5"
          />
          <ellipse
            cx="258"
            cy="153"
            rx="28"
            ry="17"
            fill="rgba(197,157,60,0.12)"
            stroke="rgba(197,157,60,0.3)"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <text
            x="258"
            y="157"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            Graft in sinus
          </text>
          <rect x="312" y="200" width="32" height="16" rx="5" fill="#c59d3c" />
          <text
            x="328"
            y="212"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <line
            x1="190"
            y1="108"
            x2="90"
            y2="65"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="85"
            y="62"
            textAnchor="end"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Nasal wall cortex
          </text>
          <line
            x1="330"
            y1="194"
            x2="480"
            y2="238"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="485"
            y="241"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Double bicortical
          </text>
          <text
            x="485"
            y="255"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            anchorage (20–25mm)
          </text>
        </svg>
        <p>
          Trans-sinus implants are placed at the ridge crest and angled
          mesially, passing through the maxillary sinus and anchoring
          simultaneously in the crestal bone and the nasal wall — achieving
          double bicortical anchorage. This provides excellent primary stability
          without requiring zygomatic placement or extensive sinus grafting. A
          small amount of bone graft material is placed around the exposed
          portion of the implant within the sinus during the same appointment.
          Trans-sinus implants are particularly useful in Bedrossian Zone I and
          II atrophy where the sinus has expanded but some crestal bone remains.
          They offer a technically demanding but highly effective alternative
          when anatomy permits.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Technique 5 of 6</p>
        <h2>Sub-Periosteal Implants</h2>
        <svg
          width="100%"
          viewBox="0 0 680 250"
          role="img"
          style={{
            display: 'block',
            margin: '1rem 0',
            maxWidth: '100%',
            overflowX: 'hidden' as const,
          }}
        >
          <title>Sub-periosteal implant cross-section</title>
          <desc>
            Custom-fabricated titanium framework resting on the jawbone surface
            beneath the gum, with abutment posts supporting crowns above.
          </desc>
          <defs>
            <marker
              id="a5"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>
          <rect
            x="120"
            y="158"
            width="360"
            height="42"
            rx="10"
            fill="rgba(197,157,60,0.18)"
            stroke="rgba(197,157,60,0.5)"
            strokeWidth="1.5"
          />
          <text
            x="300"
            y="182"
            textAnchor="middle"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Severely resorbed jawbone
          </text>
          <rect
            x="110"
            y="136"
            width="380"
            height="24"
            rx="8"
            fill="rgba(220,140,140,0.15)"
            stroke="rgba(220,140,140,0.3)"
            strokeWidth="1"
          />
          <text
            x="300"
            y="151"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(220,140,140,0.85)',
              fontFamily: 'sans-serif',
            }}
          >
            Gum tissue
          </text>
          <rect
            x="130"
            y="141"
            width="340"
            height="18"
            rx="5"
            fill="rgba(197,157,60,0.32)"
            stroke="#c59d3c"
            strokeWidth="2"
          />
          <text
            x="300"
            y="153"
            textAnchor="middle"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            3D custom framework — sits on bone surface
          </text>
          <rect x="194" y="110" width="12" height="33" rx="3" fill="#c59d3c" />
          <rect x="294" y="110" width="12" height="33" rx="3" fill="#c59d3c" />
          <rect x="394" y="110" width="12" height="33" rx="3" fill="#c59d3c" />
          <rect x="178" y="94" width="44" height="18" rx="5" fill="#c59d3c" />
          <rect x="278" y="94" width="44" height="18" rx="5" fill="#c59d3c" />
          <rect x="378" y="94" width="44" height="18" rx="5" fill="#c59d3c" />
          <text
            x="200"
            y="106"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <text
            x="300"
            y="106"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <text
            x="400"
            y="106"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <line
            x1="130"
            y1="150"
            x2="55"
            y2="185"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="50"
            y="188"
            textAnchor="end"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            No bone
          </text>
          <text
            x="50"
            y="202"
            textAnchor="end"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            penetration
          </text>
          <line
            x1="490"
            y1="150"
            x2="560"
            y2="120"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="565"
            y="118"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Titanium frame
          </text>
          <text
            x="565"
            y="132"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            CBCT-guided fit
          </text>
        </svg>
        <p>
          Sub-periosteal implants rest directly on the jawbone surface beneath
          the gum tissue, rather than penetrating the bone. They are
          custom-fabricated using a 3D CBCT scan — the resulting titanium
          framework conforms precisely to the ridge for intimate, distributed
          contact. Abutment posts protrude through the gum to support the
          prosthesis. Sub-periosteal implants are ideal for patients with
          extreme bone loss who cannot accommodate any endosseous implant —
          including zygomatic — and who are not candidates for bone grafting.
          Modern CBCT-guided fabrication has dramatically improved fit and
          long-term outcomes for this technique.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Technique 6 of 6</p>
        <h2>Trans-Mandibular Implants</h2>
        <svg
          width="100%"
          viewBox="0 0 680 275"
          role="img"
          style={{
            display: 'block',
            margin: '1rem 0',
            maxWidth: '100%',
            overflowX: 'hidden' as const,
          }}
        >
          <title>Trans-mandibular implant cross-section</title>
          <desc>
            Implant posts passing completely through the lower jaw from ridge to
            inferior cortex, anchored by an extraoral baseplate beneath the
            chin.
          </desc>
          <defs>
            <marker
              id="a6"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>
          <rect
            x="160"
            y="125"
            width="280"
            height="72"
            rx="14"
            fill="rgba(197,157,60,0.18)"
            stroke="rgba(197,157,60,0.5)"
            strokeWidth="1.5"
          />
          <text
            x="300"
            y="164"
            textAnchor="middle"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Mandible (lower jaw)
          </text>
          <rect
            x="160"
            y="193"
            width="280"
            height="12"
            rx="5"
            fill="rgba(197,157,60,0.3)"
            stroke="rgba(197,157,60,0.6)"
            strokeWidth="1"
          />
          <rect
            x="200"
            y="207"
            width="200"
            height="10"
            rx="4"
            fill="rgba(197,157,60,0.4)"
            stroke="#c59d3c"
            strokeWidth="1.5"
          />
          <text
            x="300"
            y="216"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Extraoral baseplate (beneath chin)
          </text>
          <rect
            x="160"
            y="113"
            width="280"
            height="14"
            rx="4"
            fill="rgba(220,140,140,0.15)"
            stroke="rgba(220,140,140,0.3)"
            strokeWidth="1"
          />
          <text
            x="300"
            y="124"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: 'rgba(220,140,140,0.8)',
              fontFamily: 'sans-serif',
            }}
          >
            Gum tissue — severely resorbed ridge
          </text>
          <rect x="213" y="82" width="10" height="140" rx="3" fill="#c59d3c" />
          <rect x="295" y="82" width="10" height="140" rx="3" fill="#c59d3c" />
          <rect x="377" y="82" width="10" height="140" rx="3" fill="#c59d3c" />
          <rect x="197" y="66" width="42" height="18" rx="5" fill="#c59d3c" />
          <rect x="279" y="66" width="42" height="18" rx="5" fill="#c59d3c" />
          <rect x="361" y="66" width="42" height="18" rx="5" fill="#c59d3c" />
          <text
            x="218"
            y="78"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <text
            x="300"
            y="78"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <text
            x="382"
            y="78"
            textAnchor="middle"
            style={{
              fontSize: '9px',
              fill: '#07111c',
              fontFamily: 'sans-serif',
              fontWeight: '600',
            }}
          >
            Crown
          </text>
          <line
            x1="160"
            y1="212"
            x2="80"
            y2="238"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="75"
            y="238"
            textAnchor="end"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Baseplate
          </text>
          <text
            x="75"
            y="252"
            textAnchor="end"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            under chin
          </text>
          <line
            x1="440"
            y1="160"
            x2="510"
            y2="160"
            stroke="rgba(197,157,60,0.4)"
            strokeWidth="0.5"
            strokeDasharray="3 3"
          />
          <text
            x="515"
            y="158"
            style={{
              fontSize: '11px',
              fill: 'rgba(197,157,60,0.9)',
              fontFamily: 'sans-serif',
            }}
          >
            Full mandible
          </text>
          <text
            x="515"
            y="172"
            style={{
              fontSize: '10px',
              fill: 'rgba(197,157,60,0.7)',
              fontFamily: 'sans-serif',
            }}
          >
            penetration top to bottom
          </text>
        </svg>
        <p>
          Trans-mandibular implants are a specialized solution for the severely
          atrophic lower jaw, where bone loss is so extreme that no conventional
          option is feasible. The implant system consists of long posts that
          pass completely through the mandible from the crestal ridge to the
          inferior cortex beneath the chin, where they are secured by an
          extraoral baseplate. This provides extremely stable, full-thickness
          anchorage even in the most severely resorbed lower jaw.
          Trans-mandibular implants are one of the most technically demanding
          procedures in implant dentistry, reserved for cases where all other
          lower jaw implant options have been exhausted. They have been
          performed since the 1970s and have a well-documented history of
          success in appropriately selected patients.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Our Approach</p>
        <h2>A Specialized Evaluation Makes All the Difference</h2>
        <p>
          Not every surgeon has the training or experience to offer these
          advanced techniques — and not every patient who has been turned away
          is actually out of options. At NorthStar, Dr. Kampf performs a
          comprehensive evaluation using cone beam CT imaging to assess your
          bone anatomy in full detail and determine which approach — or
          combination of approaches — is best suited to your situation.
          Planning also considers your medical history, previous implant
          treatment, denture use, and the position of each implant in relation
          to the surrounding facial anatomy. 3D digital planning helps map
          the intended implant paths before surgery.
        </p>
        <p>
          We believe every patient deserves a thorough, honest evaluation before
          accepting that implants are not possible. Our consultations are
          detailed, unhurried, and focused entirely on finding the best path
          forward. In many cases, patients who came to us after being turned
          away elsewhere have gone on to receive fixed, permanent teeth they
          never thought were within reach.
        </p>
      </div>

      <section className="page-section" aria-labelledby="advanced-implant-choices-title">
        <p className="page-kicker">An informed decision</p>
        <h2 id="advanced-implant-choices-title" style={{ scrollMarginTop: '8rem' }}>Understand your options before choosing.</h2>
        <p>Advanced implants may offer another path when bone is limited. The right choice depends on your anatomy, health, goals, and willingness to maintain the restoration.</p>
        <div className="page-card-grid">
          <div className="page-card"><h3>Your evaluation</h3><p>Examination and CBCT imaging help assess bone, sinus health, previous treatment, and the space needed for your final teeth.</p></div>
          <div className="page-card"><h3>Risks to discuss</h3><p>Possible complications include infection, implant loss, sinus problems, and repairs to the bridge or connecting parts. Zygomatic implants also carry risks involving nearby structures, including the eye socket. Your clinician explains the risks specific to your proposed procedure.</p></div>
          <div className="page-card"><h3>Other paths to compare</h3><p>Depending on your findings, alternatives may include conventional implants with grafting, an implant-retained removable denture, or a conventional denture. Compare the procedures, healing time, maintenance, and fees.</p></div>
        </div>
        <p>Immediate fixed teeth are possible in selected cases, but neither immediate loading nor a particular result can be promised. Take time to discuss the plan and ask questions.</p>
        <p>Clinical reference: <a href="https://link.springer.com/article/10.1186/s40729-023-00489-9" target="_blank" rel="noopener noreferrer">ITI consensus on zygomatic implant planning, risks, and outcomes</a>. This overview supports your consultation; your consent discussion addresses your individual procedure.</p>
      </section>
      <div className="page-section">
        <p className="page-kicker">Treatment &amp; Recovery</p>
        <h2>What to Expect After Planning</h2>
        <p>
          Your surgical and anesthesia plan is tailored to the procedure and
          your medical history. Complex remote anchorage treatment may be
          performed with IV sedation or general anesthesia, depending on your
          needs and the surgical setting.
        </p>
        <p>
          When implant stability and the treatment plan permit, a fixed
          provisional set of teeth may be attached at the time of surgery.
          Immediate teeth are not appropriate for every case. The final
          restoration is planned after healing and reassessment, which may
          take several months.
        </p>
      </div>
      <div className="page-section">
        <p className="page-kicker">Long-Term Care</p>
        <h2>Maintaining Your Implant Restoration</h2>
        <p>
          Ongoing care includes cleaning around the implants and prosthesis,
          following your individualized home-care instructions, and attending
          regular professional maintenance appointments. These visits allow
          the team to monitor the tissues, implants, and restoration over time.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Take the Next Step</p>
        <h2>Schedule a Specialized Consultation</h2>
        <p>
          If you have been told you cannot get dental implants — for any reason
          — we invite you to come in and let us take a fresh look. A second
          opinion from a surgeon with specialized expertise in complex and
          advanced implant techniques may reveal options that were previously
          overlooked. Contact NorthStar Implant Dentistry today to schedule your
          evaluation. There may be more hope than you realize.
        </p>
      </div>
    </PageLayout>
  );
}

export function BotchedSmilePage() {
  return (
    <PageLayout
      kicker="We Can Help"
      title="Failed Dental Implants & Second Opinions"
      faqs={failedImplantFaqs}
      subtitle="Request an evaluation for a loose implant or bridge, pain around an implant, exposed components, or a restoration that no longer fits."
      ctaLabel="Request a Second Opinion"
      ctaHref="/contact/#consultation"
    >
      <section className="page-section">
        <h2>What happens when a dental implant fails?</h2>
        <p>The next step is to find out whether the problem involves the crown or bridge, a connecting component, or the implant and surrounding tissue. An examination and imaging as needed can help the team discuss whether repair, treatment of the surrounding tissue, or implant removal is appropriate.</p>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/37271498/">Clinical reference: European Federation of Periodontology guideline on peri-implant disease</a>.</p>
        <p><SiteLink href="/about/">Meet Dr. Peter Kampf</SiteLink> or <SiteLink href="/contact/">request an implant evaluation</SiteLink>.</p>
      </section>

      <div className="page-section">
        <p className="page-kicker">Common Problems We See</p>
        <h2>Signs That Something Has Gone Wrong</h2>
        <ClinicalWarningCards />
      </div>

      <div className="page-section">
        <p className="page-kicker">Our Process</p>
        <h2>How We Evaluate and Correct Failed Cases</h2>
        <p>
          Every corrective case begins with a comprehensive evaluation —
          including a detailed clinical examination, full cone beam CT (3D)
          imaging to assess the current state of your implants and bone, and an
          honest conversation about what went wrong, what can be corrected, and
          what the realistic path forward looks like. We never make promises we
          cannot keep, and we take the time to make sure you fully understand
          your options before any treatment is planned.
        </p>
        <p>
          Corrective treatment plans are highly individualized and may involve
          implant removal and replacement, bone regeneration procedures, soft
          tissue grafting, new prosthetic work coordinated with your restorative
          dentist, or a combination of these approaches. Our goal is to resolve
          your current problems, restore your function and appearance, and
          ensure that the final result is built on a solid foundation that will
          serve you well for years to come.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Get a Second Opinion</p>
        <h2>You Deserve a Smile You Can Be Proud Of</h2>
        <p>
          If you are unhappy with prior dental work — or if you are experiencing
          pain, instability, or aesthetic concerns with existing implants or
          restorations — do not wait. Contact NorthStar Implant Dentistry to
          schedule a corrective consultation. We will give you an honest,
          thorough assessment and work with you to develop a plan that restores
          both your smile and your confidence.
        </p>
      </div>
    </PageLayout>
  );
}

export function SubPeriostealImplantPage() {
  return (
    <PageLayout
      kicker="The Hidden Gem of Implantology"
      title="Sub-Periosteal Implant"
      subtitle="A time-tested, custom-fabricated implant solution for patients with severely resorbed jawbones who cannot accommodate conventional implants."
    >
      <div className="page-section">
        <p className="page-kicker">What Is a Sub-Periosteal Implant?</p>
        <h2>An Elegant Solution for a Complex Problem</h2>
        <p>
          A sub-periosteal implant is a type of dental implant that rests on top
          of the jawbone, beneath the gum tissue, rather than being inserted
          into the bone the way conventional endosseous implants are. It is
          custom-fabricated — using precise 3D imaging of the patient's bone
          anatomy — to sit flush against the surface of the ridge and provide
          stable support for a prosthetic tooth or set of teeth.
        </p>
        <p>
          Sub-periosteal implants were actually one of the earliest forms of
          dental implantology, introduced decades before the modern titanium
          screw implant became the standard of care. While they fell out of
          widespread use as bone grafting techniques improved, they have
          experienced a significant resurgence in recent years — driven by
          advances in 3D imaging and computer-aided design that allow for
          unprecedented precision in fabrication. Today, the sub-periosteal
          implant is recognized as a sophisticated and highly effective solution
          for a select group of patients — earning it the title of "the hidden
          gem of implantology."
        </p>
      </div>

      {/* ── Sub-Periosteal Photo Gallery ── */}
      <div className="page-section">
        <p className="page-kicker">See It in Action</p>
        <h2>Sub-Periosteal Implants — Clinical Examples</h2>
        <p>
          The images below show real sub-periosteal implant frameworks and
          restorations, illustrating how the custom-fabricated structure
          conforms to the bone and supports a full set of fixed teeth.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: '1rem',
            marginTop: '1.2rem',
          }}
        >
          <figure style={{ margin: 0 }}>
            <img
              loading="lazy"
              src="/assets/content/7e7ff321dc086c.jpg"
              alt="Sub-periosteal implant framework on lower jaw model"
              style={{
                width: '100%',
                borderRadius: '0.9rem',
                objectFit: 'cover',
                aspectRatio: '4/3',
                border: '1px solid rgba(197,157,60,0.3)',
                boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
              }}
            />
            <figcaption
              style={{
                fontSize: '0.8rem',
                color: 'rgba(197,157,60,0.75)',
                marginTop: '0.5rem',
                textAlign: 'center',
              }}
            >
              Lower jaw framework model with abutment posts
            </figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <img
              loading="lazy"
              src="/assets/content/97e1e0453d06cd.jpg"
              alt="Sub-periosteal implant — upper jaw with zygomatic anchorage"
              style={{
                width: '100%',
                borderRadius: '0.9rem',
                objectFit: 'cover',
                aspectRatio: '4/3',
                border: '1px solid rgba(197,157,60,0.3)',
                boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
              }}
            />
            <figcaption
              style={{
                fontSize: '0.8rem',
                color: 'rgba(197,157,60,0.75)',
                marginTop: '0.5rem',
                textAlign: 'center',
              }}
            >
              Upper jaw sub-periosteal framework with zygomatic anchorage
            </figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <img
              loading="lazy"
              src="/assets/content/9b5a8c8febb9ad.jpg"
              alt="Sub-periosteal implant placement with prosthesis"
              style={{
                width: '100%',
                borderRadius: '0.9rem',
                objectFit: 'cover',
                aspectRatio: '4/3',
                border: '1px solid rgba(197,157,60,0.3)',
                boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
              }}
            />
            <figcaption
              style={{
                fontSize: '0.8rem',
                color: 'rgba(197,157,60,0.75)',
                marginTop: '0.5rem',
                textAlign: 'center',
              }}
            >
              Full implant system with prosthetic teeth ready for attachment
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="page-section">
        <p className="page-kicker">Who Is a Candidate?</p>
        <h2>When Sub-Periosteal Implants Are the Right Choice</h2>
        <p>
          Sub-periosteal implants are indicated for patients who have
          experienced severe jawbone resorption — typically long-term denture
          wearers, patients who have lost teeth due to advanced periodontal
          disease, or individuals who are not candidates for bone grafting due
          to medical conditions, prior radiation, or personal preference. The
          key criterion is insufficient bone height or width to accommodate a
          conventional implant, even after grafting.
        </p>
        <p>
          These patients are often told by other providers that implants are
          simply not possible. The sub-periosteal implant offers a compelling
          alternative — avoiding the need for extensive bone grafting,
          significantly reducing treatment time, and delivering a fixed, stable
          restoration on a bone structure that conventional approaches cannot
          utilize.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">The Process</p>
        <h2>What to Expect</h2>
        <p>
          Treatment begins with a high-resolution cone beam CT scan that
          captures a precise 3D model of the patient's jawbone. Using this data,
          the sub-periosteal implant framework is digitally designed and
          custom-fabricated in a dental laboratory to match the exact contours
          of the bone surface. The result is a framework that fits with
          remarkable precision — distributing load evenly across the ridge and
          providing a stable platform for the prosthesis.
        </p>
        <p>
          Surgical placement involves a single procedure in which the gum tissue
          is gently reflected, the custom framework is seated directly onto the
          bone, and the tissue is closed around the implant's abutment posts.
          Healing typically takes several weeks, after which the final
          prosthesis is attached. The procedure is performed under local
          anesthesia with sedation available, and most patients are pleasantly
          surprised by the straightforward nature of the recovery.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Outcomes</p>
        <h2>Results & Long-Term Expectations</h2>
        <p>
          When properly planned and placed, sub-periosteal implants provide
          excellent stability, function, and patient satisfaction. They are
          particularly valued for restoring chewing function and eliminating the
          instability and discomfort of conventional dentures — outcomes that
          can dramatically improve quality of life. As with all implant
          solutions, long-term success depends on maintaining excellent oral
          hygiene around the framework and prosthesis, and attending regular
          professional maintenance appointments.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Interested in Learning More?</p>
        <h2>Schedule a Consultation</h2>
        <p>
          If you have been told that implants are not an option for you due to
          bone loss, the sub-periosteal implant may be the solution that changes
          everything. Dr. Kampf at NorthStar Implant Dentistry has the
          specialized knowledge and experience to evaluate whether this approach
          is appropriate for your anatomy and goals. Contact us today to
          schedule a comprehensive consultation and find out whether the hidden
          gem of implantology is right for you.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── HydraFacial Page ─────────────────────────────────────────────────────────
// STEP 1: Create a new file in StackBlitz src/ called hydrafacial-images.ts
//         and paste the contents of hydrafacial-images.ts into it.
//
// STEP 2: Add this import to the TOP of your pages.tsx (with the other imports):
//   import { SYNDEO_IMG, BA1_IMG, BA2_IMG, PERK_LIP_IMG, PERK_EYE_IMG } from './hydrafacial-images';
//
// STEP 3: Replace your existing HydraFacialPage function with everything below.

export function HydraFacialPage() {
  return (
    <PageLayout
      kicker="Glow From Within"
      title="HydraFacial"
      subtitle="Cleansing, exfoliation, and hydration tailored to your skin. Discuss your goals and what to expect at your consultation."
    >

      {/* ── Authorized Provider Badge ── */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg,#f4d88c,#d1a245)', color: '#1d1302', fontWeight: 700, fontSize: '0.85rem', padding: '0.5rem 1.2rem', borderRadius: '999px', marginBottom: '1.5rem', letterSpacing: '0.02em' }}>
        ✓ Authorized HydraFacial Provider
      </div>

      {/* ── Why NorthStar ── */}
      <div className="page-section">
        <p className="page-kicker">Why NorthStar Offers HydraFacial</p>
        <h2>Where Skin Health Meets Dental Excellence</h2>
        <p>At NorthStar Implant Dentistry, we have always believed that true health and confidence go beyond the teeth. The face is the canvas — and the skin on that canvas deserves the same level of expert, technology-driven care that we bring to every surgical procedure we perform. HydraFacial is the natural extension of that philosophy: clinically proven, non-invasive, and capable of delivering results that patients can see immediately after a single visit.</p>
        <p>More than a facial, HydraFacial is a medically backed skin treatment used in thousands of professional practices worldwide. Whether you are a dental patient looking to complement your new smile with radiant, healthy skin, or a new patient drawn in by the treatment itself, NorthStar is your trusted destination for whole-face confidence.</p>
      </div>

      {/* ── Device + Technology ── */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '2rem', alignItems: 'center' }}>
        <div>
          <p className="page-kicker">The Technology</p>
          <h2>Patented Vortex-Fusion® Technology</h2>
          <p>HydraFacial is built around a proprietary Vortex-Fusion delivery system — a patented technology that uses a spiral HydroPeel® tip and vacuum-powered fluidics to simultaneously remove impurities from the skin while infusing deeply nourishing serums. Unlike traditional facials that cleanse and hydrate as separate steps, HydraFacial does both at once, in a continuous closed-loop process that maximizes serum absorption and minimizes irritation.</p>
          <p>Treatment is intended to improve the appearance and hydration of your skin. Results and recovery vary; ask the team about possible temporary redness or sensitivity and the aftercare that applies to you.</p>
        </div>
        <div>
          <img
            src={SYNDEO_IMG}
            alt="HydraFacial Syndeo device at NorthStar"
            style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(197,157,60,0.2)' }}
          />
        </div>
      </div>

      {/* ── 7-Step Breakdown ── */}
      <div className="page-section">
        <p className="page-kicker">The Treatment</p>
        <h2>Seven Powerful Therapies — One Session</h2>
        <div className="page-card-grid">
          {[
            { title: '1. Lymphatic Therapy', body: 'Gentle suction encourages lymphatic drainage, reduces puffiness, and promotes a more sculpted, lifted appearance. This preparatory step detoxifies the skin and enhances the efficacy of all subsequent steps.' },
            { title: '2. Microdermabrasion', body: 'Gentle physical resurfacing removes surface impurities, dead skin cells, and excess oil while preparing the skin for deeper exfoliation. Leaves skin immediately smoother and more even in tone.' },
            { title: '3. Acid Peel', body: 'A gentle blend of glycolic and salicylic acids loosens deeply embedded debris and congestion from pores — without the irritation or peeling associated with traditional chemical peels.' },
            { title: '4. Vortex Extraction', body: 'Painless automated extraction removes blackheads, whiteheads, and pore congestion using the Vortex-Fusion suction system — far more comfortable and effective than manual extraction.' },
            { title: '5. Serum Infusion', body: 'Intensely nourishing serums packed with antioxidants, peptides, and hyaluronic acid are infused deep into freshly cleansed skin — visibly plumping, brightening, and restoring radiance.' },
            { title: '6. LED Light Therapy', body: 'Red or blue LED light is applied to enhance results. Red light stimulates collagen production and reduces fine lines. Blue light targets acne-causing bacteria and calms inflammation.' },
            { title: '7. Booster Personalization', body: 'A targeted super serum booster customizes every treatment to your specific concern — from anti-aging and brightening to intense hydration, acne control, or firmness restoration.' },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Treatment Tiers ── */}
      <div className="page-section">
        <p className="page-kicker">Choose Your Experience</p>
        <h2>Treatment Options at NorthStar</h2>
        <div className="page-card-grid">
          {[
            { title: 'Signature HydraFacial', time: '~30 minutes', body: 'The essential three-step experience: cleanse, extract, and hydrate. An option for first-time patients or those seeking a skin refresh. Your team will explain expected effects and aftercare.' },
            { title: 'Deluxe HydraFacial', time: '~45 minutes', body: 'Everything in the Signature treatment plus a personalized booster serum and LED light therapy. Addresses specific concerns including aging, brightness, hydration, or acne-prone skin.' },
            { title: 'Platinum HydraFacial', time: '~75 minutes', body: 'The ultimate HydraFacial experience — all seven therapies including lymphatic drainage, a premium booster, and LED therapy. The most comprehensive skin transformation in a single session.' },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <div style={{ display: 'inline-block', background: 'rgba(197,157,60,0.12)', color: '#854F0B', fontSize: '0.78rem', fontWeight: 600, padding: '2px 10px', borderRadius: '999px', marginBottom: '0.5rem', border: '1px solid rgba(197,157,60,0.3)' }}>{card.time}</div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Before & After ── */}
      <div className="page-section">
        <p className="page-kicker">Clinically Proven</p>
        <h2>Real Results — Hydralock HA Booster</h2>
        <p>The Hydralock HA booster is clinically proven to dramatically increase hydration and reduce the appearance of fine lines and wrinkles after just one treatment.*</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '1.5rem', margin: '1.5rem 0' }}>
          <img src={BA1_IMG} alt="HydraFacial before and after — hydration improvement" style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover', boxShadow: '0 6px 24px rgba(0,0,0,0.12)' }} />
          <img src={BA2_IMG} alt="HydraFacial before and after — fine line reduction" style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover', boxShadow: '0 6px 24px rgba(0,0,0,0.12)' }} />
        </div>
        <p style={{ fontSize: '0.78rem', color: '#888780' }}>*Based on Corneometer measurements of 38 participants before and 24 hours after treatment in a clinical study. Individual results may vary.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
          {[
            { stat: '37%', label: 'Reduction in wrinkles' },
            { stat: '30%', label: 'Increase in muscle tone' },
            { stat: '23%', label: 'Measurable lifting' },
            { stat: '455%', label: 'Increase in skin hydration' },
          ].map((item) => (
            <div key={item.stat} style={{ background: 'rgba(197,157,60,0.08)', border: '1px solid rgba(197,157,60,0.25)', borderRadius: '1rem', padding: '1rem', textAlign: 'center' }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.2rem', fontWeight: 300, color: '#c59d3c', margin: '0 0 0.25rem', lineHeight: 1 }}>{item.stat}</p>
              <p style={{ fontSize: '0.78rem', color: '#4a5668', margin: 0, lineHeight: 1.4 }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Booster Serums ── */}
      <div className="page-section">
        <p className="page-kicker">Personalized Super Serums</p>
        <h2>HydraFacial Boosters — Targeted Results</h2>
        <p>Booster serums transform every treatment into a fully customized skin experience. Each booster amplifies results for a specific concern and can be added to any Deluxe or Platinum treatment. Our team will recommend the right booster during your consultation.</p>
        <div className="page-card-grid">
          {[
            { title: 'ReGen GF+', body: "Growth factor booster that mimics the skin's natural repair process to reduce visible signs of aging, boost collagen and elastin, and restore youthful firmness." },
            { title: 'Dermabuilder', body: 'A nine-peptide complex that deeply hydrates, strengthens the skin barrier, and visibly reduces signs of aging — firmer, more youthful-looking skin after a single session.' },
            { title: 'Britenol', body: 'Brightening booster featuring a proprietary Vita-C Complex that visibly evens skin tone, reduces dark spots, and delivers an immediate luminous, revived glow.' },
            { title: 'Hydralock HA', body: 'Triple hyaluronic acid complex clinically proven to deliver a 455% increase in skin hydration and a 63% reduction in wrinkle appearance after just one treatment.' },
            { title: 'Rozatrol', body: 'Calming booster designed to reduce visible redness, soothe reactive skin, and minimize oiliness — ideal for sensitive, rosacea-prone, or acne-reactive complexions.' },
            { title: 'Beta-HD', body: 'Deep-cleansing booster that targets congestion, minimizes pore appearance, and reduces visible breakouts — the go-to for acne-prone or oily skin types.' },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Perk Add-Ons ── */}
      <div className="page-section">
        <p className="page-kicker">Take-Home Add-Ons</p>
        <h2>HydraFacial Perk — Lip & Eye Enhancements</h2>
        <p>The HydraFacial Perk system extends your results beyond the treatment room. These targeted rollerball serums use micro-rollers to gently exfoliate and infuse nourishing ingredients into the delicate lip and eye areas — with a take-home pen so the glow continues between visits.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <img src={PERK_LIP_IMG} alt="HydraFacial Perk Lip Revitalizing Serum" style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover', objectPosition: 'center', aspectRatio: '3/4', boxShadow: '0 6px 24px rgba(0,0,0,0.10)', border: '1px solid rgba(197,157,60,0.15)' }} />
            <p style={{ fontWeight: 600, margin: 0, color: '#07111c', fontSize: '0.95rem' }}>Perk Lip Revitalizing Serum</p>
            <p style={{ fontSize: '0.85rem', color: '#4a5668', margin: 0 }}>Exfoliates and nourishes the lip area for a plumper, smoother pout. Includes a take-home rollerball to extend results between visits.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <img src={PERK_EYE_IMG} alt="HydraFacial Perk Eye Replenishing Serum" style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover', objectPosition: 'center', aspectRatio: '3/4', boxShadow: '0 6px 24px rgba(0,0,0,0.10)', border: '1px solid rgba(197,157,60,0.15)' }} />
            <p style={{ fontWeight: 600, margin: 0, color: '#07111c', fontSize: '0.95rem' }}>Perk Eye Replenishing Serum</p>
            <p style={{ fontSize: '0.85rem', color: '#4a5668', margin: 0 }}>Targets fine lines, puffiness, and dark circles. Replenishes moisture and restores a bright, rested appearance around the eye area.</p>
          </div>
        </div>
      </div>

      {/* ── Video Placeholder ── */}
      <div className="page-section">
        <p className="page-kicker">See It In Action</p>
        <h2>The HydraFacial Experience</h2>
        <div style={{ background: 'rgba(197,157,60,0.06)', border: '1.5px dashed rgba(197,157,60,0.4)', borderRadius: '1rem', padding: '2.5rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#c59d3c', margin: '0 0 0.5rem' }}>Video — coming soon</p>
          <p style={{ fontSize: '0.88rem', color: '#4a5668', margin: 0, maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>Upload your HydraFacial videos to YouTube (unlisted) then replace this block with an iframe. Three videos are ready from The Drop: Overview Loop, Treatment Journey, and What's In Your Gunkie.</p>
        </div>
      </div>

      {/* ── What to Expect ── */}
      <div className="page-section">
        <p className="page-kicker">Your Visit</p>
        <h2>What to Expect at NorthStar</h2>
        <p>Your HydraFacial experience begins with a brief skin consultation to assess your concerns and select the right treatment tier and booster. The treatment itself is performed in a relaxing, comfortable setting — most patients describe the sensation as a cool, refreshing suction massage. There is no pain, no redness, and no recovery time. You are free to return to all normal activities immediately after your appointment.</p>
        <p>For optimal long-term results, we recommend a series of monthly treatments, with quarterly or seasonal maintenance visits thereafter. Our team will design a treatment schedule that fits your lifestyle and skin goals.</p>
      </div>

      {/* ── Closing CTA ── */}
      <div className="page-section">
        <p className="page-kicker">Book Your Glow</p>
        <h2>Schedule Your HydraFacial at NorthStar</h2>
        <p>Whether you are looking for a one-time radiance boost or committing to a long-term skin health regimen, NorthStar's HydraFacial service delivers results you can see and feel from your very first visit. Contact us today.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
          <a href="tel:+16313151400" style={{ display: 'inline-block', padding: '0.6rem 1.4rem', borderRadius: '999px', background: 'linear-gradient(135deg,#f4d88c,#d1a245)', color: '#1d1302', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
            Call (631) 315-1400
          </a>
          <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('/contact'); }} style={{ display: 'inline-block', padding: '0.6rem 1.4rem', borderRadius: '999px', background: 'transparent', color: '#c59d3c', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', border: '1.5px solid rgba(197,157,60,0.5)' }}>
            Request a Consultation
          </a>
        </div>
        <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#4a5668' }}>
          139-12 84th Drive, Suite 1G, Briarwood, NY 11435 &nbsp;·&nbsp; 333 East 34th Street, Suite M1, New York, NY &nbsp;·&nbsp; 283 Commack Road, Suite 130, Commack, NY &nbsp;·&nbsp; Brooklyn: 32 Court Street, Suite 301, Brooklyn, NY 11201 (opening January 4, 2027)
        </p>
      </div>

    </PageLayout>
  );
}
// ─── Emface Page ──────────────────────────────────────────────────────────────
export function EmfacePage() {
  return (
    <PageLayout
      kicker="Non-Surgical Facelift"
      title="Emface by BTL"
      subtitle="A non-invasive facial treatment using radiofrequency and facial muscle stimulation. Explore whether it suits your goals."
      description="Emface at NorthStar Implant Dentistry — BTL's revolutionary Synchronized RF and HIFES technology delivers a non-surgical facelift with clinically proven lifting and tightening results. Briarwood, Manhattan, Commack; Brooklyn opening January 4, 2027."
    >
      <div className="page-section">
        <p className="page-kicker">A Perfect Complement to Implant Care</p>
        <h2>Why NorthStar Offers Emface</h2>
        <p>
          At NorthStar Implant Dentistry, we restore smiles — and we believe
          that a restored smile deserves a restored face to go with it. Emface
          is a non-invasive facial treatment, and it is a natural extension of the same commitment
          to precision, technology, and patient outcomes that defines everything
          we do.
        </p>
        <p>
          For patients who want to look as confident and youthful as their new
          smile makes them feel — without needles, fillers, or surgery, Emface may be an option. Your
          consultation includes a discussion of suitability, expected effects, and aftercare. And for the significant percentage of
          dental patients who are already committed to their health and
          appearance, offering Emface at NorthStar means they can address both
          concerns in one trusted, familiar environment.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">What Is Emface?</p>
        <h2>Two Technologies. One Revolutionary Treatment.</h2>
        <p>
          Emface, developed by BTL Aesthetics — the company behind the globally
          acclaimed Emsculpt body-contouring platform — is the world's first
          treatment to simultaneously address both the skin and the underlying
          facial muscles in a single, non-invasive session. This dual-action
          approach sets Emface apart from every other facial rejuvenation
          technology on the market.
        </p>
        <p>
          Traditional anti-aging treatments target either the skin (fillers,
          Botox, laser) or the muscles (surgical facelift) — but never both at
          once, and never without needles, incisions, or significant recovery.
          Emface changes this equation entirely by combining two synchronized
          energy technologies that work in concert to lift every layer of the
          face from the deepest muscle to the outermost skin — producing a
          natural, comprehensive result that looks like a refreshed, younger
          version of yourself.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">The Technology</p>
        <h2>Synchronized RF + HIFES — How It Works</h2>
        <div className="page-card-grid">
          {[
            {
              title: 'Synchronized Radiofrequency (RF)',
              body: "Precisely calibrated radiofrequency energy is delivered to the dermis, heating the skin's deeper layers to stimulate the production of new collagen and elastin fibers. This produces progressive tightening and smoothing of the skin surface — reducing the appearance of fine lines and wrinkles while improving overall skin texture, tone, and radiance.",
            },
            {
              title: 'High-Intensity Facial Electrical Stimulation (HIFES™)',
              body: 'HIFES technology selectively activates and contracts the specific facial muscles targeted by the treatment — the frontalis, zygomaticus, and risorius — in a controlled, repeatable pattern that is far more efficient than voluntary muscle exercise. These contractions increase muscle density and tone, restoring the structural support of the face and producing a measurable lifting effect.',
            },
            {
              title: 'Synchronized Delivery',
              body: 'What makes Emface unique is that both technologies operate simultaneously in a synchronized protocol — meaning the muscle is being toned and lifted at the same moment the skin is being tightened and rejuvenated. This synergistic effect produces results greater than either technology could achieve independently, and in far less time.',
            },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <p className="page-kicker">Treatment Areas</p>
        <h2>Where Emface Lifts and Transforms</h2>
        <div className="page-card-grid">
          {[
            {
              title: 'Forehead',
              body: 'HIFES tones the frontalis muscle to elevate brows and open the upper face, while RF smooths forehead lines and restores a refreshed, more awake appearance.',
            },
            {
              title: 'Cheeks',
              body: 'Toning the zygomaticus and risorius muscles restores mid-face volume and definition, lifting sagging cheeks and restoring the natural contours of youth.',
            },
            {
              title: 'Jawline',
              body: 'Improved muscle tone and skin tightening along the jaw defines the jawline, reduces jowling, and creates a cleaner, more sculpted lower face profile.',
            },
            {
              title: 'Under the Chin (Submentum)',
              body: 'The Emface Submentum applicator targets the neck and under-chin area — the only non-invasive treatment to address every layer from muscle to skin in this notoriously difficult-to-treat zone.',
            },
            {
              title: 'Eye Area',
              body: "Dedicated eye applicators firm the framework around the eyes, helping to lift drooping eyelids, reduce under-eye puffiness, and address crow's feet.",
            },
            {
              title: 'Overall Facial Lifting',
              body: 'The combined effect of RF and HIFES across all treatment areas produces a comprehensive, whole-face lifting result — natural-looking, symmetrical, and progressively improving over 6–12 weeks.',
            },
          ].map((card) => (
            <div key={card.title} className="page-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <p className="page-kicker">Clinically Proven Results</p>
        <h2>The Numbers Speak for Themselves</h2>
        <p>
          Emface's efficacy is supported by nine independent clinical studies —
          a level of scientific validation that is rare in the aesthetics
          industry. Across these studies, participants who completed the
          recommended treatment course of four sessions experienced, on average:
        </p>
        <ul>
          <li>
            <strong>37% reduction in wrinkles</strong> — measured objectively
            using standardized skin analysis photography
          </li>
          <li>
            <strong>30% increase in facial muscle tone</strong> — quantified
            using ultrasound imaging and MRI measurement of muscle density
          </li>
          <li>
            <strong>23% lifting effect</strong> — verified through standardized
            photographic comparison and patient-reported outcomes
          </li>
        </ul>
        <p>
          Optimal results are typically seen 6–12 weeks after the final session,
          as the body's natural collagen production and muscle remodeling
          processes continue to work. Results last six months to one year, with
          maintenance treatments recommended every six to twelve months to
          sustain the lifting and tightening effect over time.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">What to Expect</p>
        <h2>Your Emface Experience at NorthStar</h2>
        <p>
          Each Emface session takes approximately 20 minutes — making it
          genuinely compatible with a busy professional schedule. Hands-free
          applicator patches are placed on the targeted areas of the face,
          settings are calibrated to your individual anatomy, and treatment
          begins. Most patients describe the sensation as a warm, gentle
          tingling combined with mild muscle twitching — entirely comfortable
          and requiring no anesthesia or numbing cream.
        </p>
        <p>
          Recovery experiences vary; ask your treating team what to expect. The vast majority of patients apply
          makeup, exercise, and return to work immediately after their session.
          A small number of patients experience minor, transient redness that
          resolves within minutes to hours. The standard treatment protocol
          consists of four sessions, each scheduled one week apart. Additional
          sessions can be added for patients seeking enhanced results or who are
          addressing more significant aging concerns. Our team will conduct a
          thorough consultation before your first session to assess your facial
          anatomy and customize your treatment plan.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Who Is a Candidate?</p>
        <h2>Is Emface Right for You?</h2>
        <p>
          Emface is an excellent option for men and women of virtually any age
          who are looking to address or prevent common signs of facial aging —
          including sagging cheeks, a softened jawline, drooping brows or
          eyelids, a double chin, or general loss of facial definition and
          firmness. It is particularly well-suited for patients who prefer to
          avoid injectable treatments, are not ready for surgical intervention,
          or want to maintain and extend the results of prior aesthetic
          procedures.
        </p>
        <p>
          Emface can be used as a standalone treatment or in combination with
          other non-invasive approaches. Importantly, it does not interfere with
          existing Botox or filler results — in fact, many aesthetic providers
          use Emface in conjunction with injectables to achieve a more
          comprehensive and longer-lasting outcome. As with any aesthetic
          treatment, a consultation with our team is the best way to determine
          whether Emface is appropriate for your specific anatomy, goals, and
          expectations.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Also at NorthStar</p>
        <h2>Pair Emface with HydraFacial for Complete Facial Rejuvenation</h2>
        <p>
          For patients seeking the most comprehensive non-invasive facial
          transformation available, we recommend combining Emface with our
          HydraFacial service. While Emface addresses the structural layers of
          the face — lifting muscles and tightening skin — HydraFacial perfects
          the surface: deeply cleansing, extracting impurities, and infusing the
          skin with nourishing serums for an immediate, radiant glow. Together,
          these two treatments address every dimension of facial health and
          beauty — from the deepest muscle to the outermost skin — without a
          single needle, incision, or day of recovery.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Begin Your Transformation</p>
        <h2>Schedule Your Emface Consultation at NorthStar</h2>
        <p>
          If you are ready to lift, firm, and rejuvenate your face without
          surgery or injections, Emface at NorthStar Implant Dentistry is your
          next step. Contact us today to schedule a consultation with our team.
          We will assess your facial anatomy, discuss your goals honestly, and
          design a personalized treatment plan that delivers visible, lasting
          results — naturally.
        </p>
      </div>
    </PageLayout>
  );
}

// ─── Terms of Use / IP Notice ───────────────────────────────────────────────
export function TermsPage() {
  return (
    <PageLayout
      kicker="Legal"
      title="Terms of Use & Intellectual Property Notice"
      subtitle="Please review these terms before using this website."
      description="Terms of Use and intellectual property notice for NorthStar Implant Dentistry, P.C."
    >
      <div className="page-section">
        <p className="page-kicker">Last Updated</p>
        <p><time dateTime="2026-11-17">November 17, 2026</time></p>
      </div>

      <div className="page-section">
        <p className="page-kicker">About This Site</p>
        <h2>Ownership</h2>
        <p>
          This website (northstarimplants.com) is owned and operated by
          NorthStar Implant Dentistry, P.C. (&#8220;NorthStar,&#8221;
          &#8220;we,&#8221; &#8220;us,&#8221; or &#8220;our&#8221;). By using
          this site, you agree to the terms below.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Intellectual Property</p>
        <h2>Trademarks &amp; Copyright</h2>
        <p>
          All content on this site &#8212; including but not limited to text,
          graphics, the compass wheel navigation design, page layouts,
          photographs, and the overall look and feel &#8212; is the property
          of NorthStar Implant Dentistry, P.C. or its licensors, and is
          protected by U.S. copyright and trademark law.
        </p>
        <p>
          &#8220;NorthStar Implant Dentistry,&#8221; the NorthStar compass
          wheel design, and &#8220;Guiding Patients One Smile at a
          Time&#8221; are trademarks of NorthStar Implant Dentistry, P.C. Use
          of these marks without our prior written permission is prohibited.
        </p>
        <p>
          You may view and print pages from this site for your own personal,
          non-commercial use. You may not reproduce, republish, distribute,
          or create derivative works from any part of this site without our
          prior written consent.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Patient Content</p>
        <h2>Photos and Testimonials</h2>
        <p>
          Before-and-after images and patient testimonials appearing on this
          site are used with the applicable patient&#8217;s consent. These
          images and testimonials remain the property of NorthStar Implant
          Dentistry, P.C. and may not be copied or reused.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Important</p>
        <h2>No Medical Advice</h2>
        <p>
          Content on this site is provided for general informational purposes
          only and does not constitute dental or medical advice. It is not a
          substitute for a consultation with a qualified dental professional.
          Always seek the advice of your dentist or physician regarding any
          questions about a medical condition or treatment.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Linked Sites</p>
        <h2>Third-Party Links</h2>
        <p>
          This site may link to third-party websites (e.g., patient portals,
          payment processors). We are not responsible for the content or
          practices of any linked third-party site.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Legal</p>
        <h2>Limitation of Liability &amp; Governing Law</h2>
        <p>
          NorthStar Implant Dentistry, P.C. makes no warranties regarding the
          accuracy or completeness of information on this site and is not
          liable for any damages arising from your use of the site, to the
          fullest extent permitted by law. These terms are governed by the
          laws of the State of New York, without regard to conflict-of-law
          principles.
        </p>
      </div>

      <div className="page-section">
        <p className="page-kicker">Contact</p>
        <h2>Reporting Infringement / Questions</h2>
        <p>
          If you believe content on this site infringes your rights, or if
          you have questions about these terms, contact us at:
        </p>
        <p>
          NorthStar Implant Dentistry, P.C.
          <br />
          <SiteLink href="/contact/">Contact the practice</SiteLink>
          <br />
          <a href="tel:6313151400" style={{ color: '#f3d37a' }}>
            631-315-1400
          </a>
        </p>
      </div>
    </PageLayout>
  );
}
