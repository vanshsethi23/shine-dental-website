/**
 * Patient FAQs, in the plain clinical register.
 * DENTIST REVIEW REQUIRED before launch (see CONTENT-TODO.md).
 * The home page shows the first six; /contact/ shows all of them.
 */
import { hoursSentence } from '../lib/hours';

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'Does a root canal hurt?',
    answer:
      'The tooth is numbed before we start. Most people feel pressure rather than pain, and some soreness for a day or two afterwards is normal.',
  },
  {
    question: 'How long does a dental implant take?',
    answer:
      'It is usually done in stages over a few months, because the bone needs time to heal around the implant before the final tooth is fitted. Your dentist will give you a plan after examining you.',
  },
  {
    question: 'Does scaling damage or weaken teeth?',
    answer:
      'No. Scaling removes hardened deposits from the tooth surface; it does not remove enamel. Teeth can feel sensitive for a few days afterwards.',
  },
  {
    question: 'Do you treat children?',
    answer:
      'Yes. Our Pediatric Dentistry care is gentle and aims to make visits positive from the first appointment.',
  },
  {
    question: 'When is the clinic open?',
    // Rendered from clinic.ts, never typed here.
    answer: hoursSentence.replace(/\. (\w+) closed\.$/, '. We are closed on $1s.'),
  },
  {
    question: 'How do I book an appointment?',
    answer: 'Use the booking form, call us, or message us on WhatsApp. We will confirm your slot.',
  },
  {
    question: 'I live outside Delhi. Can I be treated here?',
    answer:
      'Yes. Tell us about your treatment when you book, and we will plan your visits to keep your trips as few as possible.',
  },
  {
    question: 'What should I do if a mouth ulcer does not heal?',
    answer:
      'Any ulcer that has not healed in two weeks should be examined. Book a visit and we will check it.',
  },
];
