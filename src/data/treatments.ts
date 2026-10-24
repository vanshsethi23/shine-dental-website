/**
 * The eleven treatments. `description` is the approved copy, verbatim.
 *
 * DENTIST REVIEW REQUIRED: whoFor, steps, aftercare and faqs are general
 * patient information drafted for the website. A dentist at the clinic must
 * check every line before launch (see CONTENT-TODO.md). Do not add prices,
 * success rates, durations in years or promised outcomes here.
 */

export type IconName =
  | 'smile' | 'shield-check' | 'activity' | 'braces'
  | 'sparkles' | 'stethoscope' | 'syringe' | 'baby';

export interface Treatment {
  slug: string;
  name: string;
  icon: IconName;
  featured: boolean;
  description: string;
  /** Used in <title>: "<seoName> in Lajpat Nagar, New Delhi". */
  seoName: string;
  metaDescription: string;
  whoFor: string[];
  steps: string[];
  aftercare: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
}

export const treatments: Treatment[] = [
  {
    slug: 'full-mouth-rehabilitation',
    name: 'Full Mouth Rehabilitation (Dentures)',
    icon: 'smile',
    featured: true,
    description:
      'Rediscover the joy of a complete smile. Full Mouth Rehabilitation restores missing teeth with dentures planned around your bite, your comfort and your confidence.',
    seoName: 'Full Mouth Rehabilitation and Dentures',
    metaDescription:
      'Full Mouth Rehabilitation (Dentures) at Shine Dental Care, Lajpat Nagar 1, New Delhi. Dentures planned around your bite and comfort. Book a consultation.',
    whoFor: [
      'You have lost many or all of your teeth in one or both jaws.',
      'Your current dentures feel loose, rub your gums or make eating difficult.',
      'Several worn or broken teeth are affecting how you bite, chew or speak.',
    ],
    steps: [
      'Consultation: we examine your mouth, gums and bite, take X-rays if needed and talk through the options with you.',
      'Impressions and bite records: we take moulds of your mouth and measure how your jaws meet.',
      'Try-in: you see and wear a wax trial version so we can check fit, bite and appearance before the final denture is made.',
      'Fitting: we fit your dentures, check the bite and show you how to put them in, take them out and clean them.',
      'Review visits: we adjust any spots that feel sore as your mouth settles.',
    ],
    aftercare: [
      'Expect a few weeks of getting used to new dentures. Start with soft food cut into small pieces.',
      'Take dentures out at night unless your dentist advises otherwise, and keep them in water so they do not dry out.',
      'Brush your dentures daily with a soft brush and clean your gums and tongue.',
      'Come back if anything rubs or feels sore. Do not adjust dentures yourself.',
    ],
    faqs: [
      {
        question: 'Will I be without teeth while my dentures are made?',
        answer:
          'Not always. Depending on your situation, an immediate denture can sometimes be fitted on the day teeth are removed. Your dentist will explain what is suitable for you.',
      },
      {
        question: 'Can dentures be fixed in place?',
        answer:
          'In some cases dentures can be supported by dental implants so they are more stable. This depends on your bone and general health and is assessed at consultation.',
      },
    ],
    related: ['dental-implants', 'crowns-and-bridges', 'tooth-extraction'],
  },
  {
    slug: 'crowns-and-bridges',
    name: 'Crowns & Bridges',
    icon: 'shield-check',
    featured: true,
    description:
      'Restore function and aesthetics with precision. Our fixed crowns and bridges rebuild damaged or missing teeth with durable, natural-looking results for a confident smile.',
    seoName: 'Dental Crowns and Bridges',
    metaDescription:
      'Crowns & Bridges at Shine Dental Care, Lajpat Nagar 1, New Delhi. Fixed crowns and bridges to rebuild damaged or missing teeth. Book a consultation.',
    whoFor: [
      'A tooth is cracked, heavily filled or weakened and needs protection.',
      'A tooth has had Root Canal Treatment and needs a crown to strengthen it.',
      'One or more teeth are missing and the teeth on either side can support a bridge.',
    ],
    steps: [
      'Consultation: we examine the tooth, take X-rays and explain whether a crown or bridge suits you.',
      'Preparation: the tooth is numbed and shaped so the crown can fit over it.',
      'Impression or scan: we record the shape of the prepared tooth and choose a shade that matches your other teeth.',
      'Temporary crown: you wear a temporary crown while the final one is made.',
      'Fitting: we check the fit, bite and colour, then fix the crown or bridge in place.',
    ],
    aftercare: [
      'Avoid very hard or sticky food on a temporary crown.',
      'Some sensitivity to hot and cold for a few days after fitting is common.',
      'Brush twice a day and clean under a bridge with floss threaders or interdental brushes as shown at your visit.',
      'Keep your regular check-ups so we can look at the crown edges and the gums around them.',
    ],
    faqs: [
      {
        question: 'How many visits does a crown need?',
        answer:
          'Usually two: one to prepare the tooth and take the impression, and one to fit the final crown. Your dentist will confirm this after examining you.',
      },
      {
        question: 'Will a crown look different from my other teeth?',
        answer:
          'The shade and shape are chosen to blend with the teeth next to it. You can see and discuss the crown before it is fixed.',
      },
    ],
    related: ['root-canal-treatment', 'dental-implants', 'dental-filling'],
  },
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    icon: 'stethoscope',
    featured: true,
    description:
      'Implants built to last, with care that keeps them that way. A fixed replacement for missing teeth that looks, feels and works like your own, so you can rediscover your radiant grin.',
    seoName: 'Dental Implants',
    metaDescription:
      'Dental Implants at Shine Dental Care, Lajpat Nagar 1, New Delhi. A fixed replacement for missing teeth, planned in stages after examination. Book a consultation.',
    whoFor: [
      'You are missing one tooth, several teeth or all your teeth in a jaw.',
      'You would prefer a fixed option to a removable denture.',
      'Your gums are healthy and there is enough bone to hold an implant, or bone can be built up first.',
    ],
    steps: [
      'Consultation and planning: we examine your mouth, review your medical history and take X-rays or a scan to check the bone.',
      'Implant placement: under local anaesthesia, a small titanium post is placed in the jaw where the tooth root used to be.',
      'Healing: the bone is given time to heal around the implant. This usually takes a few months, and a temporary tooth may be fitted meanwhile.',
      'Abutment and impression: a connector is attached to the implant and we take an impression for the final tooth.',
      'Final tooth: the crown, bridge or denture is fitted onto the implant and the bite is checked.',
    ],
    aftercare: [
      'After placement, expect some swelling or discomfort for a few days. Follow the medicine and rinsing advice you are given.',
      'Eat soft food on the other side while the area heals, and avoid smoking, which slows healing.',
      'Clean around the implant every day as shown, including between teeth.',
      'Keep regular check-ups and cleanings. Implants need the same care as natural teeth to stay healthy.',
    ],
    faqs: [
      {
        question: 'How long does a dental implant take?',
        answer:
          'It is usually done in stages over a few months, because the bone needs time to heal around the implant before the final tooth is fitted. Your dentist will give you a plan after examining you.',
      },
      {
        question: 'Is everyone suitable for an implant?',
        answer:
          'Not everyone. Bone volume, gum health, some medical conditions and smoking all affect suitability. We check these at consultation and explain the alternatives if an implant is not right for you.',
      },
      {
        question: 'Will I be awake during the procedure?',
        answer:
          'Yes. The area is numbed with local anaesthesia, so you should feel pressure but not sharp pain. Tell us if you feel anxious and we will talk you through each step.',
      },
    ],
    related: ['crowns-and-bridges', 'full-mouth-rehabilitation', 'tooth-extraction'],
  },
  {
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment (RCT)',
    icon: 'activity',
    featured: true,
    description:
      'Experience pain relief and preserve your natural tooth with our precise Root Canal Treatment, ensuring lasting oral health and comfort.',
    seoName: 'Root Canal Treatment (RCT)',
    metaDescription:
      'Root Canal Treatment (RCT) at Shine Dental Care, Lajpat Nagar 1, New Delhi. Treat an infected or inflamed tooth and keep your natural tooth. Book a visit.',
    whoFor: [
      'You have toothache that lingers, wakes you at night or hurts when you bite.',
      'A tooth is sensitive to hot or cold long after the food or drink is gone.',
      'X-rays show infection at the tip of a root, or a deep cavity has reached the nerve.',
    ],
    steps: [
      'Examination: we check the tooth and take an X-ray to see the roots.',
      'Numbing: the tooth and surrounding area are numbed with local anaesthesia.',
      'Cleaning: we make a small opening, remove the inflamed or infected pulp and clean and shape the root canals.',
      'Filling: the canals are filled and sealed. A temporary filling may be placed between visits.',
      'Restoration: the tooth is restored with a filling or, often, a crown to protect it.',
    ],
    aftercare: [
      'Some soreness for a day or two is normal. Take pain relief as advised.',
      'Avoid chewing hard food on the tooth until it has its final filling or crown.',
      'If you have a temporary filling, come back for the final restoration as planned.',
      'Contact us if swelling increases or pain gets worse rather than better.',
    ],
    faqs: [
      {
        question: 'Does a root canal hurt?',
        answer:
          'The tooth is numbed before we start. Most people feel pressure rather than pain, and some soreness for a day or two afterwards is normal.',
      },
      {
        question: 'How many visits does Root Canal Treatment need?',
        answer:
          'It can be one or more visits depending on the tooth and how much infection there is. Your dentist will tell you at the first appointment.',
      },
    ],
    related: ['crowns-and-bridges', 'dental-filling', 'tooth-extraction'],
  },
  {
    slug: 'orthodontic-treatment',
    name: 'Orthodontic Treatment',
    icon: 'braces',
    featured: true,
    description:
      'Straighten and perfect your smile with precision. Our Orthodontic Treatment gives you a confident, aligned smile and lasting oral well-being.',
    seoName: 'Orthodontic Treatment and Braces',
    metaDescription:
      'Orthodontic Treatment at Shine Dental Care, Lajpat Nagar 1, New Delhi. Braces and aligners to straighten teeth for children and adults. Book a consultation.',
    whoFor: [
      'Your teeth are crowded, gapped, crooked or stick out.',
      'Your upper and lower teeth do not meet properly when you bite.',
      'Children from around the age the adult teeth come in, and adults of any age with healthy gums.',
    ],
    steps: [
      'Consultation: we examine your teeth and bite and discuss what you would like to change.',
      'Records: we take photographs, X-rays and impressions or scans to plan treatment.',
      'Treatment plan: we explain the options, such as fixed braces or clear aligners, and what each involves.',
      'Fitting: the braces are fitted or the first aligners are given to you.',
      'Adjustment visits: regular visits to adjust the braces or check progress with aligners.',
      'Retainers: when the teeth are in position, retainers are fitted to help hold them there.',
    ],
    aftercare: [
      'Teeth often feel tender for a few days after fitting or adjustment. Soft food helps.',
      'Brush carefully around brackets and wires after meals. We will show you how.',
      'Avoid hard and sticky food that can break brackets.',
      'Wear your retainers as instructed. Teeth can move back without them.',
    ],
    faqs: [
      {
        question: 'Am I too old for braces?',
        answer:
          'Adults can have orthodontic treatment as long as the teeth and gums are healthy. We assess this at consultation.',
      },
      {
        question: 'How often will I need to visit?',
        answer:
          'Usually every few weeks during active treatment. Your dentist will set the schedule after fitting.',
      },
    ],
    related: ['cosmetic-dentistry', 'pediatric-dentistry', 'teeth-scaling'],
  },
  {
    slug: 'teeth-scaling',
    name: 'Teeth Scaling',
    icon: 'sparkles',
    featured: false,
    description:
      'Professional cleaning that removes plaque and tartar build-up, protects your gums and leaves your smile fresher and brighter.',
    seoName: 'Teeth Scaling and Cleaning',
    metaDescription:
      'Teeth Scaling at Shine Dental Care, Lajpat Nagar 1, New Delhi. Professional cleaning to remove plaque and tartar and protect your gums. Book a visit.',
    whoFor: [
      'Your gums bleed when you brush or floss.',
      'You can see or feel hard deposits (tartar) on your teeth.',
      'You have bad breath, or it has been a while since your last professional cleaning.',
    ],
    steps: [
      'Check-up: we examine your teeth and gums and look for areas of tartar and gum inflammation.',
      'Scaling: an ultrasonic scaler and hand instruments remove plaque and tartar above and just below the gum line.',
      'Polishing: the teeth are polished to remove surface stains and make it harder for plaque to stick.',
      'Advice: we show you brushing and cleaning between the teeth, and suggest when to come back.',
    ],
    aftercare: [
      'Teeth can feel sensitive for a few days. A toothpaste for sensitive teeth can help.',
      'Gums may be a little sore or bleed slightly at first. This usually settles as they heal.',
      'Brush twice a day and clean between your teeth daily to keep tartar from building up again.',
    ],
    faqs: [
      {
        question: 'Does scaling damage or weaken teeth?',
        answer:
          'No. Scaling removes hardened deposits from the tooth surface; it does not remove enamel. Teeth can feel sensitive for a few days afterwards.',
      },
      {
        question: 'Is scaling the same as teeth whitening?',
        answer:
          'No. Scaling removes plaque, tartar and some surface stains, so teeth can look cleaner and brighter. It does not change the natural colour of the teeth.',
      },
    ],
    related: ['dental-filling', 'cosmetic-dentistry', 'pediatric-dentistry'],
  },
  {
    slug: 'dental-filling',
    name: 'Dental Filling',
    icon: 'shield-check',
    featured: false,
    description:
      'Restore your smile seamlessly with dental fillings. Our skilled team places durable, natural-looking fillings for a confident, healthy smile.',
    seoName: 'Dental Fillings',
    metaDescription:
      'Dental Filling at Shine Dental Care, Lajpat Nagar 1, New Delhi. Tooth-coloured fillings to repair cavities and small chips. Book a visit.',
    whoFor: [
      'You have a cavity, often noticed as a dark spot, a hole or sensitivity to sweet food.',
      'A tooth has a small chip or crack.',
      'An old filling is worn, broken or leaking.',
    ],
    steps: [
      'Examination: we check the tooth and may take an X-ray to see how deep the cavity is.',
      'Numbing: the tooth is numbed if needed.',
      'Preparation: decay or the old filling is removed and the tooth is cleaned.',
      'Filling: tooth-coloured filling material is placed in layers and hardened with a curing light.',
      'Finishing: the filling is shaped and polished, and your bite is checked.',
    ],
    aftercare: [
      'If you were numbed, wait until the feeling returns before eating to avoid biting your cheek or tongue.',
      'Mild sensitivity for a few days is common.',
      'Contact us if your bite feels high or uneven once the numbness has gone.',
    ],
    faqs: [
      {
        question: 'Will the filling match my teeth?',
        answer:
          'Tooth-coloured fillings are shade-matched to the tooth, so they blend in with the surrounding enamel.',
      },
      {
        question: 'Can I eat after a filling?',
        answer:
          'Tooth-coloured fillings are hardened during the visit. If you were numbed, wait until the feeling returns before eating.',
      },
    ],
    related: ['root-canal-treatment', 'teeth-scaling', 'crowns-and-bridges'],
  },
  {
    slug: 'tooth-extraction',
    name: 'Tooth Extraction',
    icon: 'syringe',
    featured: false,
    description:
      'Efficient, gentle extractions under local anaesthesia. Our skilled team keeps you comfortable throughout and guides your recovery for good oral health.',
    seoName: 'Tooth Extraction',
    metaDescription:
      'Tooth Extraction at Shine Dental Care, Lajpat Nagar 1, New Delhi. Gentle extractions under local anaesthesia with clear aftercare advice. Book a visit.',
    whoFor: [
      'A tooth is too badly broken or decayed to be repaired.',
      'A wisdom tooth is causing pain, swelling or repeated infection.',
      'A tooth needs to come out as part of orthodontic or denture treatment.',
    ],
    steps: [
      'Assessment: we examine the tooth, take an X-ray and check your medical history and medicines.',
      'Numbing: the area is numbed with local anaesthesia.',
      'Removal: the tooth is gently loosened and removed. You may feel pressure but should not feel sharp pain.',
      'Gauze and advice: you bite on gauze to help a clot form, and we go through aftercare with you.',
      'Review: we may ask you to come back to check healing or to remove stitches.',
    ],
    aftercare: [
      'Bite on the gauze as instructed. Do not rinse, spit forcefully or drink through a straw for the first 24 hours.',
      'Eat soft, cool food and chew on the other side.',
      'Avoid smoking, which slows healing and can cause a painful dry socket.',
      'After the first day, rinse gently with warm salt water as advised.',
      'Contact us if bleeding does not settle, or if pain or swelling gets worse after a few days.',
    ],
    faqs: [
      {
        question: 'Will I feel the extraction?',
        answer:
          'The area is numbed before we start. Most people feel pressure and movement rather than pain. Tell us at any time if you feel discomfort.',
      },
      {
        question: 'What can replace an extracted tooth?',
        answer:
          'Options include a dental implant, a bridge or a denture. We can discuss these before the extraction so you have a plan.',
      },
    ],
    related: ['dental-implants', 'crowns-and-bridges', 'full-mouth-rehabilitation'],
  },
  {
    slug: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    icon: 'sparkles',
    featured: false,
    description:
      "Elevate your smile with Cosmetic Dentistry. It's time to flaunt that smile, with confident transformations planned around you.",
    seoName: 'Cosmetic Dentistry',
    metaDescription:
      'Cosmetic Dentistry at Shine Dental Care, Lajpat Nagar 1, New Delhi. Smile improvements planned around you after a full examination. Book a consultation.',
    whoFor: [
      'You would like to change the colour, shape, size or alignment of your teeth.',
      'You have chipped, worn or uneven teeth, or gaps you would like to close.',
      'Your teeth and gums are healthy, or any problems can be treated first.',
    ],
    steps: [
      'Consultation: we listen to what you would like to change and examine your teeth and gums.',
      'Health first: any decay or gum problems are treated before cosmetic work begins.',
      'Plan: we explain the suitable options, such as tooth-coloured bonding, veneers or crowns, with what each involves.',
      'Treatment: the agreed work is carried out over one or more visits.',
      'Review: we check the result, your bite and how you feel about your smile.',
    ],
    aftercare: [
      'Brush twice a day and clean between your teeth to keep the gums healthy around any new work.',
      'Tea, coffee and tobacco can stain teeth and some materials over time.',
      'Avoid biting hard objects such as pens or nails.',
      'Keep regular check-ups so we can look after the work.',
    ],
    faqs: [
      {
        question: 'Do you offer teeth whitening?',
        answer:
          'Please ask at your consultation. We will examine your teeth and explain which options are suitable for you.',
      },
      {
        question: 'Can I see the plan before treatment starts?',
        answer:
          'Yes. We explain each option and what it involves before you decide, and nothing starts until you agree.',
      },
    ],
    related: ['orthodontic-treatment', 'crowns-and-bridges', 'teeth-scaling'],
  },
  {
    slug: 'pediatric-dentistry',
    name: 'Pediatric Dentistry',
    icon: 'baby',
    featured: false,
    description:
      'Nurturing young smiles with gentle care. Our Pediatric Dentistry makes dental visits a positive experience and builds lifelong oral health habits.',
    seoName: 'Pediatric Dentistry for Children',
    metaDescription:
      "Pediatric Dentistry at Shine Dental Care, Lajpat Nagar 1, New Delhi. Gentle dental care for children and advice for parents. Book your child's visit.",
    whoFor: [
      "Babies and children, from the first tooth onwards.",
      'Children with toothache, cavities, a knocked or chipped tooth, or worries about the dentist.',
      'Parents who want advice on brushing, diet, thumb-sucking or how teeth are coming in.',
    ],
    steps: [
      'Getting comfortable: we introduce the chair and instruments to your child at their pace.',
      'Check-up: we look at the teeth, gums and how the teeth are developing.',
      'Prevention: where suitable, we clean the teeth and apply fluoride or fissure sealants.',
      'Treatment: any fillings or other treatment are explained to you and your child before we begin.',
      'Home advice: we show you and your child how to brush and what to eat and drink for healthy teeth.',
    ],
    aftercare: [
      'Help young children brush twice a day with a fluoride toothpaste suited to their age.',
      'Keep sugary snacks and drinks to mealtimes.',
      'If your child was numbed, watch that they do not bite their lip or cheek until the feeling returns.',
      'Bring your child for regular check-ups so small problems are found early.',
    ],
    faqs: [
      {
        question: 'What happens at my child\'s first visit?',
        answer:
          'Mostly getting to know us. We let your child sit in the chair, count their teeth and talk to you about brushing and diet. Treatment is only done if it is needed and you agree.',
      },
      {
        question: 'When should my child first see a dentist?',
        answer:
          'A first visit around the time the first tooth appears, or by the first birthday, helps your child get used to the dentist early.',
      },
    ],
    related: ['teeth-scaling', 'dental-filling', 'orthodontic-treatment'],
  },
  {
    slug: 'mouth-ulcers',
    name: 'Mouth Ulcers',
    icon: 'stethoscope',
    featured: false,
    description:
      'Painful mouth ulcers, including herpetiform and major ulcers, are diagnosed and treated here. Treatment usually includes a medicated gel or ointment and advice on rinsing, and most ulcers settle within one to two weeks. Any ulcer that has not healed in two weeks should be examined, and we will check it for you.',
    seoName: 'Mouth Ulcer Treatment',
    metaDescription:
      'Mouth Ulcer diagnosis and treatment at Shine Dental Care, Lajpat Nagar 1, New Delhi. Any ulcer not healed in two weeks should be examined. Book a visit.',
    whoFor: [
      'You have painful ulcers that keep coming back.',
      'An ulcer makes eating, drinking or brushing difficult.',
      'You have an ulcer that has not healed in two weeks. This should always be examined.',
    ],
    steps: [
      'Examination: we look at the ulcer and the rest of your mouth and ask about your health, medicines and diet.',
      'Finding the cause: we check for things that can trigger ulcers, such as a sharp tooth, a rubbing denture or brace.',
      'Treatment: usually a medicated gel or ointment, with advice on rinsing and on foods to avoid while it heals.',
      'Follow-up: if an ulcer has not healed in two weeks, or looks unusual, we will examine it again and may refer you for further tests.',
    ],
    aftercare: [
      'Use the gel, ointment or rinse exactly as advised.',
      'Avoid spicy, salty and acidic food until the ulcer heals.',
      'Use a soft toothbrush and take care around the sore area.',
      'Come back if the ulcer has not healed in two weeks, or if you get new symptoms.',
    ],
    faqs: [
      {
        question: 'What should I do if a mouth ulcer does not heal?',
        answer:
          'Any ulcer that has not healed in two weeks should be examined. Book a visit and we will check it.',
      },
      {
        question: 'Are mouth ulcers contagious?',
        answer:
          'Common mouth ulcers are not contagious. Some sores, such as those caused by the cold sore virus, can spread, so let us examine any sore you are unsure about.',
      },
    ],
    related: ['teeth-scaling', 'dental-filling', 'pediatric-dentistry'],
  },
];

export const featuredTreatments = treatments.filter((t) => t.featured);
export const treatmentBySlug = (slug: string) => treatments.find((t) => t.slug === slug);
