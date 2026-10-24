/** Site navigation. Clinic facts live in clinic.ts, not here. */
import { treatments } from './treatments';

export interface NavChild {
  href: string;
  label: string;
  icon: string;
  /** false = page not built yet; kept out of the menu until it exists. */
  ready?: boolean;
}
export interface NavItem { href: string; label: string; children?: NavChild[]; allLabel?: string; cta?: { text: string; label: string; href: string }; }

const allNavItems: NavItem[] = [
  { href: '/', label: 'Home' },
  {
    href: '/treatments/', label: 'Treatments', allLabel: 'All treatments',
    cta: { text: 'Not sure which treatment you need?', label: 'Book an appointment', href: '/contact/#book' },
    children: treatments.map((t) => ({ href: `/treatments/${t.slug}/`, label: t.name, icon: t.icon })),
  },
  {
    href: '/about/', label: 'The Practice',
    children: [
      { href: '/about/', label: 'About Us', icon: 'info' },
      { href: '/about/#team', label: 'Our Professional Team', icon: 'users' },
      { href: '/about/#clinic-tour', label: 'Clinic Tour Images', icon: 'images' },
    ],
  },
  {
    href: '/results/', label: 'Credibility',
    children: [
      { href: '/results/', label: 'Treatment Results', icon: 'columns-2' },
      { href: '/results/#patient-stories', label: 'Patient Stories & Testimonials', icon: 'message-square-quote' },
      { href: '/community-outreach/', label: 'Community Outreach', icon: 'heart-handshake' },
    ],
  },
  {
    href: '/contact/', label: 'Contact',
    children: [
      { href: '/contact/', label: 'Contact Us', icon: 'mail' },
      { href: '/why-choose-us/', label: 'Why Choose Us', icon: 'award' },
    ],
  },
];

/** The menu as rendered: children whose page is not ready are left out. */
export const navItems: NavItem[] = allNavItems.map((n) =>
  n.children ? { ...n, children: n.children.filter((c) => c.ready !== false) } : n,
);
