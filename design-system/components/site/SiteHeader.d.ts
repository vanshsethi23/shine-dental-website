import * as React from 'react';

export interface NavItem { id: string; label: string }

/**
 * The one sticky element on a page: 72px, opaque white, bottom border, gaining
 * --shadow-3 after 8px of scroll. Phone number and the booking action are always visible.
 */
export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement> {
  items?: NavItem[];
  /** id of the current page */
  active?: string;
  onNavigate?: (id: string) => void;
  phone?: string;
  /** Pass true once the page has scrolled past 8px */
  scrolled?: boolean;
  /** Badge path relative to the rendering page */
  logoSrc?: string;
}
export function SiteHeader(props: SiteHeaderProps): JSX.Element;
