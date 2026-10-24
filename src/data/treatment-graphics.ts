/**
 * Explainer graphic for each treatment page (src/assets/treatments/<slug>.webp,
 * 1536 x 1024, supplied by the clinic on 24 Oct 2026). Shown beside the page
 * heading. These are ILLUSTRATIONS (the before/after panels and faces are not
 * real patients), so each is labelled "Illustration" on the page.
 * See CONTENT-TODO.md for wording inside the graphics that needs changing.
 */
import type { ImageMetadata } from 'astro';
import scaling from '../assets/treatments/teeth-scaling.webp';
import cosmetic from '../assets/treatments/cosmetic-dentistry.webp';
import crowns from '../assets/treatments/crowns-and-bridges.webp';
import filling from '../assets/treatments/dental-filling.webp';
import implants from '../assets/treatments/dental-implants.webp';
import pediatric from '../assets/treatments/pediatric-dentistry.webp';
import fmr from '../assets/treatments/full-mouth-rehabilitation.webp';
import ortho from '../assets/treatments/orthodontic-treatment.webp';
import ulcers from '../assets/treatments/mouth-ulcers.webp';
import rct from '../assets/treatments/root-canal-treatment.webp';
import extraction from '../assets/treatments/tooth-extraction.webp';

export interface TreatmentGraphic { image: ImageMetadata; alt: string; caption?: string; }

export const treatmentGraphics: Record<string, TreatmentGraphic> = {
  'teeth-scaling': { image: scaling, alt: 'Illustration of teeth scaling: an ultrasonic scaler removing tartar, with before (plaque and tartar build-up) and after (clean teeth) close-ups, and four benefits: removes plaque and tartar, protects your gums, brighter and fresher smile, better oral health.' },
  'cosmetic-dentistry': { image: cosmetic, alt: 'Illustration of cosmetic dentistry: a before and after smile, four options (teeth whitening, veneers, dental bonding, tooth reshaping) and four benefits: enhances appearance, boosts confidence, natural results, personalised treatment.' },
  'crowns-and-bridges': { image: crowns, alt: 'Illustration of a crown fitting over a prepared tooth and a three-unit bridge spanning a gap, with four benefits: durable, natural-looking results, restores function, boosts confidence.' },
  'dental-filling': { image: filling, alt: 'Illustration of a dental filling in four steps: decayed tooth, cleaning the cavity, placing a tooth-coloured filling, final result; with benefits: stops further decay, looks natural, restores function.' },
  'dental-implants': { image: implants, alt: 'Illustration of a dental implant: a titanium implant in the jawbone, an abutment and a crown on top, a before (gap) and after (replaced tooth) close-up, and benefits: natural look and feel, restores bite and function, boosts confidence.' },
  'pediatric-dentistry': { image: pediatric, alt: 'Illustration of pediatric dentistry: a smiling child in the dental chair, and services including regular check-ups, dental sealants, fluoride treatment, space maintainers, oral hygiene guidance and cavity treatment.' },
  'full-mouth-rehabilitation': { image: fmr, alt: 'Illustration of full mouth rehabilitation with dentures in four steps: before treatment, custom planning, fitting and adjustments, your new smile; benefits; and three types: complete, partial and implant-supported dentures.' },
  'orthodontic-treatment': { image: ortho, alt: 'Illustration of orthodontic treatment: a before and after smile, three options (metal braces, ceramic braces, clear aligners) and benefits: straighter smile, better bite, improved oral health, boosts confidence.' },
  'mouth-ulcers': { image: ulcers, alt: 'Illustration of mouth ulcers: types (minor, herpetiform and major ulcers), treatment (medicated gel or ointment, rinsing advice, most heal in one to two weeks), and a reminder that any ulcer not healed in two weeks should be examined.' },
  'root-canal-treatment': { image: rct, alt: 'Illustration of root canal treatment in four steps: infected tooth, cleaning and shaping the canals, filling the canals, final restoration with a crown; with benefits: relieves tooth pain, preserves the natural tooth, restores function.' },
  'tooth-extraction': { image: extraction, alt: 'Illustration of a tooth extraction in four steps: before extraction with local anaesthesia, the tooth gently removed, the area cleaned, recovery with aftercare tips; with benefits: local anaesthesia, skilled team, faster recovery, better oral health.' },
};
