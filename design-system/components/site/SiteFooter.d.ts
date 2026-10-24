import * as React from 'react';

export interface FooterColumn { title: string; links: string[] }
export interface ClinicHours { days: string; time: string }

/** Root Navy footer: lockup with tagline, address, phone, link columns, hours. Column headings in Signal Yellow. */
export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  phone?: string;
  address?: string;
  hours?: ClinicHours[];
  columns?: FooterColumn[];
  logoSrc?: string;
}
export function SiteFooter(props: SiteFooterProps): JSX.Element;
