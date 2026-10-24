/**
 * Our Professional Team (photos supplied by the clinic, 25 Oct 2026).
 * Credentials must include degrees and the DCI / State Dental Council
 * registration number for every dentist.
 */
import type { ImageMetadata } from 'astro';
import yogesh from '../assets/team/yogesh-sethi.jpg';
import anuj from '../assets/team/anuj-shankar-tiwari.jpg';
import shrey from '../assets/team/shrey-suri.jpg';
import vivek from '../assets/team/vivek-chaudhary.jpg';
import vansh from '../assets/team/vansh-sethi.jpg';
import surekha from '../assets/team/surekha-sethi.jpg';

export interface TeamMember {
  name: string;
  role: string;
  /** Degrees and specialty, as the person wants them shown. */
  credentials?: string;
  photo: ImageMetadata;
  /** The highlighted card in the middle of the row. */
  featured?: boolean;
}

/**
 * Display order. The founder is shown in the middle, highlighted.
 * TODO (CONTENT-TODO #1/#2): DCI / State Dental Council registration numbers
 * for the dentists, and the founder's degrees.
 */
export const team: TeamMember[] = [
  { name: 'Dr. Anuj Shankar Tiwari', role: 'Oral & Maxillofacial Surgeon', credentials: 'BDS, MDS (Oral & Maxillofacial Surgeon)', photo: anuj },
  { name: 'Dr. Shrey Suri', role: 'Prosthodontist', credentials: 'BDS, MDS, Prosthodontics', photo: shrey },
  { name: 'Dr. Vivek Chaudhary', role: 'Orthodontist', credentials: 'BDS, MDS (Gold medalist), Orthodontics and Dentofacial Orthopaedics', photo: vivek },
  { name: 'Yogesh Sethi', role: 'Founder', photo: yogesh, featured: true },
  { name: 'Vansh Sethi', role: 'Marketing Manager', photo: vansh },
  { name: 'Surekha Sethi', role: 'Clinic Manager', photo: surekha },
];

/**
 * "Inside the clinic" gallery (About page), in display order.
 * Real photographs supplied by the clinic.
 */
import reception from '../assets/clinic/clinic-1.jpg';
import waiting from '../assets/clinic/clinic-2.jpg';
import entrance from '../assets/clinic/clinic-3.jpg';
import roomOne from '../assets/clinic/clinic-4.jpg';
import roomOneXray from '../assets/clinic/clinic-5.jpg';
import roomOneCounter from '../assets/clinic/clinic-6.jpg';
import roomTwo from '../assets/clinic/clinic-7.jpg';
import roomTwoWide from '../assets/clinic/clinic-8.jpg';

/**
 * ILLUSTRATIVE, not a documentary photo: the clinic's real waiting corridor
 * with people added by an image tool. Used as a placeholder at the owner's
 * request; replace with a real photograph before launch (CONTENT-TODO #3).
 */
import waitingIllustrative from '../assets/clinic/waiting-area-illustrative.jpg';
export const placeholderImage = {
  image: waitingIllustrative,
  alt: 'Illustrative image of the clinic waiting corridor, with two people seated on the sofa beside the glass-fronted treatment rooms',
};

export const clinicPhotos = [
  { image: reception, title: 'Reception', alt: 'Reception desk with warm under-lighting, and the corridor of glass-fronted treatment rooms beyond it' },
  { image: waiting, title: 'Waiting area', alt: 'Waiting area with leather sofa and armchair along the corridor, and the stairs up to the street entrance' },
  { image: entrance, title: 'Treatment room entrance', alt: 'Glass door into a treatment room, with the sign "Life is short, smile while you still have teeth"' },
  { image: roomOne, title: 'Treatment room 1', alt: 'Treatment room with a yellow dental chair, overhead light, monitor and a poster of the clinic\'s treatments' },
  { image: roomOneXray, title: 'Dental X-ray', alt: 'Wall-mounted dental X-ray unit beside the yellow dental chair, with cabinets and a hand-wash basin' },
  { image: roomOneCounter, title: 'Clean counter', alt: 'Treatment room counter with a hand-wash basin, soap and boxes of disposable gloves, next to the wall-mounted X-ray' },
  { image: roomTwo, title: 'Treatment room 2', alt: 'Second treatment room with a blue dental chair, instrument tray and the dentist\'s desk' },
  { image: roomTwoWide, title: 'Treatment room 2, wide', alt: 'Second treatment room seen from the corner: blue dental chair, overhead light and frosted glass partitions' },
];
