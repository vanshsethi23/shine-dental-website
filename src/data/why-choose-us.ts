/**
 * "Why Choose Us" page copy (supplied by the owner, 25 Oct 2026).
 * Owner to confirm the factual items before launch (see CONTENT-TODO.md):
 * the equipment listed under Advanced Dental Technology, digital records,
 * and the payment options.
 */
export const whyIntro = [
  'As a trusted dental clinic in Lajpat Nagar, Shine Dental Care & Implant Centre has been the first call for patients across South Delhi seeking expert, ethical and compassionate dental care. Here is what they find when they reach us.',
  'From the very first phone call or WhatsApp message, you will notice the difference: a team that listens carefully, answers honestly, and treats your time as something worth respecting. We do not oversell, overbook or overtreat. We aim to deliver what we promise, consistently and with care.',
];

export const whyCards: { title: string; icon: string; text: string[]; link?: { href: string; label: string } }[] = [
  { title: 'Easy Appointment Booking', icon: 'calendar-check', text: ['Book by phone, WhatsApp, filling the appointment form or walk-in. Our scheduling is simple, our response times are fast, and our team respects your time completely.'], link: { href: '/contact/#book', label: 'Book an appointment' } },
  { title: 'Convenient Location', icon: 'map-pin', text: ['Shine Dental Care & Implant Centre is conveniently located in the heart of South Delhi, making us easily accessible for patients from across Lajpat Nagar, Jangpura, Defence Colony, Greater Kailash, and beyond.'], link: { href: '/#visit', label: 'Find the clinic' } },
  { title: 'Welcoming Staff', icon: 'heart-handshake', text: ['Our friendly and compassionate team ensures you feel comfortable and cared for at every visit.'] },
  { title: 'Specialised Expert Care', icon: 'stethoscope', text: ['Experienced dental specialists providing precise, evidence-based treatments tailored to your unique needs.'], link: { href: '/about/#team', label: 'Meet the team' } },
  { title: 'Advanced Dental Technology', icon: 'scan-line', text: ['Digital X-rays, rotary endodontics, laser therapy, and intraoral cameras — our clinic is equipped for precise, comfortable, modern dentistry.'] },
  { title: 'Sterilization & Hygiene', icon: 'shield-check', text: ['Strict sterilization protocols and high hygiene standards for your complete safety and peace of mind.'] },
  { title: 'Friendly Patient Support', icon: 'message-circle-heart', text: ['We are a dentist in South Delhi that puts patients first — from the first message to the final check-up, our support is warm, attentive, and genuine.'] },
  { title: 'Complete Treatment Records', icon: 'file-text', text: ['Thorough digital records of your dental history for seamless continuity and better treatment planning.'] },
  { title: 'Complete Family Dental Care', icon: 'users', text: ['We treat every patient with warmth, empathy, and genuine care, because your comfort truly matters.', "From your child's first check-up to your own full-mouth restoration — your whole family is welcome here."] },
  { title: 'Flexible Payments', icon: 'wallet', text: ['Multiple payment options and flexible plans to make quality dental care accessible for everyone.'] },
];
