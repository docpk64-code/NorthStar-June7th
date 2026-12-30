import type { Faq } from './seo';

/**
 * Page FAQs. Each set renders as a visible FAQ section (PageLayout `faqs` prop)
 * and as FAQPage structured data. Answers restate what the site already says —
 * do not add prices, guarantees, or outcome claims here without owner review.
 */

const PHONE = '631-315-1400';
const OFFICES = 'Briarwood (Queens), Manhattan (East 34th Street), and Commack (Long Island)';

export const dentalImplantFaqs: Faq[] = [
  {
    q: 'What is a dental implant?',
    a: 'A dental implant is a post placed in the jawbone to support a replacement tooth or teeth. As the bone heals around the implant, it can support a crown, bridge, or denture, which can help restore chewing and the appearance of your smile.',
  },
  {
    q: 'Am I a candidate for dental implants?',
    a: 'Candidates generally need enough jawbone to support the implant (or a bone graft first), healthy gums, and good overall health. Conditions such as uncontrolled diabetes, and smoking, can affect healing and need to be discussed. A consultation with an examination and, when indicated, 3D imaging is the best way to find out. Patients told elsewhere that they are not candidates may still have options such as bone grafting or remote anchorage techniques.',
  },
  {
    q: 'How long does dental implant treatment take?',
    a: 'Treatment moves through consultation, digital planning, implant placement, healing, and the final restoration. Bone healing around the implant often takes several months and varies with your anatomy, health, and whether grafting is needed. We will discuss whether temporary teeth are part of your plan.',
  },
  {
    q: 'Does getting a dental implant hurt?',
    a: 'Implant surgery is performed under local anesthesia, and sedation options are available. Before you go home we review what to expect during recovery, how to manage discomfort, and when to call the office.',
  },
  {
    q: 'Does NorthStar place the implant and make the final tooth?',
    a: 'Yes. NorthStar plans and provides your implant surgery and your final crown, bridge, or full-arch restoration, so you work with one team from evaluation through final teeth.',
  },
  {
    q: 'What are the risks and alternatives?',
    a: 'Possible complications include infection, injury to nearby nerves or teeth, sinus problems with some upper-jaw implants, and an implant that does not heal or becomes loose later. Depending on your situation, alternatives may include a tooth-supported bridge or a removable partial or full denture.',
  },
  {
    q: 'Where can I get dental implants with NorthStar?',
    a: `NorthStar sees implant patients in ${OFFICES}. A Brooklyn office at 32 Court Street opens January 4, 2027. Call ${PHONE} or request a consultation online.`,
  },
  {
    q: 'Where can I get a second opinion about complex dental implants on Long Island?',
    a: 'Dr. Peter R. Kampf, DDS, evaluates complex implant cases at NorthStar in Commack, including severe bone loss and problems with previous implants. Bring any X-rays and treatment plans you have to 283 Commack Road, Suite 130.',
  },
];

export const fullArchFaqs: Faq[] = [
  {
    q: 'What is full-arch implant treatment?',
    a: 'Full-arch treatment replaces a complete upper or lower set of missing or failing teeth. A fixed bridge attaches to implants and stays in place during daily use; an implant-retained overdenture is removable by the patient for cleaning.',
  },
  {
    q: 'Fixed bridge or removable overdenture — which is right for me?',
    a: 'It depends on your examination, 3D imaging, bone, and restorative goals. The number and position of implants, the need for grafting, and the timing of temporary teeth are all planned for your case, and we explain how each option affects chewing, cleaning, and follow-up care.',
  },
  {
    q: 'Can I get teeth on the same day as surgery?',
    a: 'A fixed healing bridge may be possible on surgery day when implant stability and the treatment plan allow it. Your final teeth follow a prototype stage and a review of healing.',
  },
  {
    q: 'Why does NorthStar use a prototype before the final teeth?',
    a: 'Tooth shape, smile line, lip support, speech, and bite are personal. A trial restoration lets you and your dentist evaluate the design together and build agreed refinements into the final full-arch teeth.',
  },
  {
    q: 'What if I have been told I do not have enough bone?',
    a: 'Patients with severe bone loss may still have options, including grafting, zygomatic or pterygoid implants, or a removable design. An evaluation with 3D imaging determines what is appropriate.',
  },
  {
    q: 'What should my full-arch estimate include?',
    a: 'Ask which teeth you will receive first, when you can test the design, what happens if you want changes, and which follow-up visits, adjustments, repairs, and remakes are included in your written estimate.',
  },
  {
    q: 'What are my alternatives to a single All-on-X bridge?',
    a: 'Depending on which teeth can be kept and where implants can be placed, options may include several shorter fixed bridges or a removable implant-supported overdenture. Ask how each design would affect cleaning, repairs and the cost of future maintenance.',
  },
];

export const costFinancingFaqs: Faq[] = [
  {
    q: 'How much do dental implants cost?',
    a: 'Cost depends on how many teeth are being replaced, the type of restoration, and whether your plan includes procedures such as extractions or bone grafting. After your evaluation, ask for a written, itemized estimate.',
  },
  {
    q: 'Does the $199 implant consultation include a 3D scan?',
    a: 'Yes. At NorthStar, $199 covers the consultation and a 3D cone beam CT (CBCT) scan together. Treatment is quoted separately after your evaluation.',
  },
  {
    q: 'What should an implant estimate include?',
    a: 'Evaluation, imaging, and planning; extractions, grafting, implant surgery, and anesthesia or sedation when applicable; temporary teeth if planned and the final crown, bridge, or full-arch restoration; and which follow-up visits are included versus billed separately.',
  },
  {
    q: 'Does insurance cover dental implants?',
    a: 'Coverage depends on your plan and the services you need. Bring your insurance information and our team can help you review benefits and estimated out-of-pocket costs before treatment.',
  },
  {
    q: 'Do you offer financing?',
    a: 'You can ask about third-party financing if you prefer to pay over time. Availability and terms depend on the provider and its approval, so review the total repayment cost, interest, and payment schedule before choosing.',
  },
];

export const sedationFaqs: Faq[] = [
  {
    q: 'What sedation options does NorthStar offer?',
    a: 'Options include local anesthesia, nitrous oxide, oral sedation, IV sedation, and general anesthesia with a qualified anesthesia provider. The right level depends on your procedure, medical history, and preferences.',
  },
  {
    q: 'Will I be asleep with IV sedation?',
    a: 'IV describes the medication route. Awareness depends on the planned sedation level: with moderate sedation you can respond to speech or touch; with deep sedation you are harder to wake and may need breathing support. General anesthesia makes you unconscious. Ask which level is planned for you.',
  },
  {
    q: 'Can I drive home after sedation?',
    a: 'After nitrous oxide most patients can drive themselves home. With oral or IV sedation, a responsible adult must accompany you and drive you home.',
  },
  {
    q: 'How is sedation kept safe?',
    a: 'Your medical history, medications, and allergies are reviewed beforehand, and you receive pre-operative instructions. During treatment your blood pressure, heart rate, oxygen saturation, and breathing are monitored, with emergency equipment immediately available.',
  },
  {
    q: 'Can I have full-arch implant surgery under general anesthesia?',
    a: 'NorthStar offers general anesthesia with a qualified anesthesia provider when appropriate. Tell us about your health history, medications and previous experiences with anesthesia. Call 631-315-1400 to discuss which office can accommodate your procedure.',
  },
];

export const wisdomTeethFaqs: Faq[] = [
  {
    q: 'When should wisdom teeth be removed?',
    a: 'Removal is often recommended when wisdom teeth are impacted or partially erupted and cause or risk pain, infection, damage to neighboring teeth, cysts, or crowding. An evaluation with imaging determines whether removal is appropriate.',
  },
  {
    q: 'What are signs of a wisdom tooth problem?',
    a: 'Pain or pressure at the back of the mouth, swollen or tender gums, jaw stiffness, a bad taste or odor, a partially erupted tooth or gum flap, and pain that radiates to the ear, jaw, or head.',
  },
  {
    q: 'How long does wisdom tooth removal take?',
    a: 'Typically 30 to 90 minutes depending on the number of teeth and their complexity. Most patients go home the same day and are comfortable within a few days.',
  },
  {
    q: 'Can I be sedated for wisdom tooth surgery?',
    a: 'Yes. The procedure is done under local anesthesia, and IV sedation is available for patients who prefer to be relaxed and unaware during surgery.',
  },
];

export const boneLossFaqs: Faq[] = [
  {
    q: 'Can I get dental implants with severe bone loss?',
    a: 'Often, yes. Depending on your examination and 3D imaging, options may include conventional implants with grafting, zygomatic or pterygoid implants, other remote anchorage techniques, subperiosteal implants, or a removable option.',
  },
  {
    q: 'What are zygomatic implants?',
    a: 'Zygomatic implants are long titanium implants that bypass the deficient upper jawbone and anchor in the dense cheekbone (zygoma). They have decades of clinical evidence, and in many cases a fixed set of teeth can be delivered the same day as surgery.',
  },
  {
    q: 'I was told I am not a candidate for implants. Should I get a second opinion?',
    a: 'A no from one provider is not necessarily the final answer. Dr. Kampf evaluates complex cases, including patients who have been turned away elsewhere.',
  },
  {
    q: 'Where can I get a second opinion about implants if I have severe bone loss?',
    a: 'You can request an evaluation with Dr. Kampf in Briarwood, Manhattan or Commack. Bring any prior scans and the plan you were given. Ask where bone is limited, whether grafting would help and what alternatives might work for your jaw.',
  },
];

export const failedImplantFaqs: Faq[] = [
  {
    q: 'What are signs that a dental implant is failing?',
    a: 'A loose implant or bridge, pain or swelling around an implant, signs of infection, exposed metal or components at the gumline, or a restoration that no longer fits or traps food.',
  },
  {
    q: 'Can a failing implant be saved?',
    a: 'Sometimes. An examination and imaging determine whether the problem is the crown or bridge, a connecting component, or the implant and surrounding tissue, and whether repair, treatment of the surrounding tissue, or removal and replacement is appropriate. Early evaluation improves the options.',
  },
  {
    q: 'What is peri-implantitis?',
    a: 'Peri-implantitis is an inflammatory condition affecting the gum and bone around an implant, similar to gum disease around natural teeth. Without treatment it can lead to progressive bone loss and implant failure.',
  },
  {
    q: 'Can NorthStar evaluate an All-on-4 bridge placed by another dentist?',
    a: 'Yes. Dr. Kampf can check whether the issue involves the bridge, its screws, the implants or the surrounding tissues. The findings determine whether repair is possible. If the bridge feels loose or painful, call promptly. Bring your implant records if available.',
  },
];

export const boneGraftingFaqs: Faq[] = [
  {
    q: 'Why would I need a bone graft before an implant?',
    a: 'After a tooth is lost the jawbone gradually shrinks. Gum disease, trauma, failed implants, or long-term missing teeth can also leave too little bone. A graft rebuilds the area so an implant can be placed with long-term stability.',
  },
  {
    q: 'How long does a bone graft take to heal?',
    a: 'A graft typically matures over about three to six months before the site is ready for an implant, though timing varies with the graft and your healing.',
  },
  {
    q: 'What graft materials are used?',
    a: 'Materials include your own bone (autograft), processed donor bone (allograft), and other materials, chosen based on the size and location of the defect, your medical history, and treatment goals.',
  },
];

export const homeFaqs: Faq[] = [
  {
    q: 'What does NorthStar Implant Dentistry do?',
    a: 'NorthStar focuses on dental implants — single teeth, multiple teeth, and full-arch restorations — and plans and provides both the implant surgery and your final teeth. We also evaluate complex cases, including severe bone loss and failing implants.',
  },
  {
    q: 'Where are your offices and what are your hours?',
    a: `We see patients in ${OFFICES}, Monday–Saturday 9am–8pm and Sunday by appointment. A Brooklyn office at 32 Court Street opens January 4, 2027. One phone number reaches every office: ${PHONE}.`,
  },
  {
    q: 'Is the Melville office still open?',
    a: `No. Our Long Island office is now at 283 Commack Road, Suite 130, Commack, NY 11725. Call ${PHONE} to schedule a visit.`,
  },
  {
    q: 'Does the online form book an appointment?',
    a: `The form requests a callback. Your appointment is confirmed once our team agrees on a time and office with you. You can also call ${PHONE}.`,
  },
  {
    q: 'Who will I see?',
    a: 'Implant care is led by Dr. Peter R. Kampf, DDS, a 1992 graduate of NYU College of Dentistry with a fellowship in Oral and Maxillofacial Surgery at Columbia Presbyterian Medical Center and a two-year fellowship in Implant Dentistry at Brookdale Medical Center.',
  },
  {
    q: 'I was told I cannot get implants. Can you help?',
    a: 'Possibly. Depending on your examination and 3D imaging, options may include bone grafting, zygomatic or pterygoid implants, other remote anchorage techniques, or a removable design.',
  },
  {
    q: 'What will my first visit cost?',
    a: `The $199 fee covers your consultation and 3D cone beam CT (CBCT) scan. Treatment costs are separate. Ask for a written, itemized estimate after your evaluation.`,
  },
  {
    q: 'How will you keep me comfortable?',
    a: 'Treatment is done with local anesthesia, and options such as nitrous oxide, oral sedation, and IV sedation are available. We explain what to expect and review recovery before you go home.',
  },
  {
    q: 'Can I get a second opinion before having all my teeth removed?',
    a: 'Yes. Bring your proposed treatment plan and any recent X-rays. Ask Dr. Kampf which teeth might be kept, why removal was recommended and how keeping teeth could change your options. Call 631-315-1400 to request a consultation.',
  },
];
