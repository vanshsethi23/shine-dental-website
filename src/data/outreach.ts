/**
 * Community Outreach page (copy and photos supplied by the owner, 25 Oct 2026).
 * Owner to confirm the figures and programme details before launch
 * (see CONTENT-TODO.md). Photos of identifiable children: keep the school's
 * and parents' permission to publish on file.
 */
import type { ImageMetadata } from 'astro';
import aryaPoster from '../assets/outreach/arya-samaj-poster.jpg';
import arya1 from '../assets/outreach/arya-samaj-1.jpg';
import arya2 from '../assets/outreach/arya-samaj-2.jpg';
import school1 from '../assets/outreach/school-1.jpg';
import school2 from '../assets/outreach/school-2.jpg';
import rk1 from '../assets/outreach/ram-katha-1.jpg';
import rk2 from '../assets/outreach/ram-katha-2.jpg';
import rk3 from '../assets/outreach/ram-katha-3.jpg';
import rk4 from '../assets/outreach/ram-katha-4.jpg';
import rk5 from '../assets/outreach/ram-katha-5.jpg';
import rk6 from '../assets/outreach/ram-katha-6.jpg';
import rk7 from '../assets/outreach/ram-katha-7.jpg';
import rk8 from '../assets/outreach/ram-katha-8.jpg';
import rk9 from '../assets/outreach/ram-katha-9.jpg';

export interface Photo { image: ImageMetadata; alt: string; }
export interface Camp { name: string; place: string; date?: string; photos: Photo[]; }

export const impact = [
  { value: '3+', label: 'Free Dental Camps' },
  { value: '100+', label: 'Senior Citizens Served' },
];

export const heroPhoto: Photo = {
  image: rk4,
  alt: 'The Shine Dental Care team with organisers and visitors at the free dental check-up camp at Shri Ram Katha Mahotsav, Jal Vihar',
};

export const campGroups: { title: string; icon: string; camps: Camp[] }[] = [
  {
    title: 'Temple dental camps',
    icon: 'heart-handshake',
    camps: [
      {
        name: 'Arya Samaj Mandir',
        place: 'Block C, Lajpat Nagar 2',
        date: '13 October 2024',
        photos: [
          { image: aryaPoster, alt: 'Poster for the free dental check-up camp by Shine Dental Care & Implant Centre at Arya Samaj Mandir, Block C, Lajpat Nagar 2, on Sunday 13 October 2024, 10:00 am to 2:00 pm' },
          { image: arya1, alt: 'A dentist examining a boy’s teeth with an intraoral camera at the Arya Samaj Mandir camp, with family members looking on' },
          { image: arya2, alt: 'A dentist talking with a woman about her teeth at the Arya Samaj Mandir camp' },
        ],
      },
      {
        name: 'Shri Ram Katha Mahotsav',
        place: 'Jal Vihar, Lajpat Nagar',
        photos: [
          { image: rk4, alt: 'The camp team with organisers, saints and visitors in front of the free dental check-up camp banner' },
          { image: rk2, alt: 'A dentist examining a woman’s teeth under the camp tent at Shri Ram Katha Mahotsav' },
          { image: rk3, alt: 'A dentist speaking with an elderly visitor before his dental check-up' },
          { image: rk1, alt: 'A dentist examining a visitor’s mouth at the camp, with a team member watching' },
          { image: rk5, alt: 'A dentist examining a woman with an intraoral camera, the results shown on a laptop' },
          { image: rk6, alt: 'A dentist checking a woman’s teeth with a dental light at the evening camp' },
          { image: rk8, alt: 'Children smiling and showing the toothpaste they were given at the camp' },
          { image: rk7, alt: 'A team member checking a young visitor’s teeth with a dental light' },
          { image: rk9, alt: 'A selfie of the Shine Dental Care team and volunteers at the camp stall' },
        ],
      },
    ],
  },
  {
    title: 'School dental camps',
    icon: 'baby',
    camps: [
      {
        name: 'Valley Of Kids School',
        place: 'B Block, East of Kailash',
        photos: [
          { image: school1, alt: 'A dentist checking a young pupil’s teeth at the school camp, and a team member filling in a record with a pupil' },
          { image: school2, alt: 'A dentist examining a young pupil with an intraoral camera connected to a laptop at the school camp' },
        ],
      },
    ],
  },
];

export const pledges = [
  { icon: 'heart-handshake', text: 'Completely free for camp attendees' },
  { icon: 'smile', text: 'Building lifelong healthy smiles' },
  { icon: 'users', text: 'Caring for those who cared for us' },
];
