import React from 'react';
import { Logo } from './Logo.jsx';
import { Icon } from './Icon.jsx';
import { Button } from '../core/Button.jsx';
import { IconButton } from '../core/IconButton.jsx';

export function SiteHeader({
  items = [], active, onNavigate, phone = '+91 98110 12345',
  scrolled = false, logoSrc, style, ...rest
}) {
  const [menu, setMenu] = React.useState(false);
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 20, background: 'var(--surface-page)',
      borderBottom: '1px solid var(--line-soft)',
      boxShadow: scrolled ? 'var(--shadow-3)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-standard)', ...style
    }} {...rest}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto', height: 72,
        padding: '0 var(--gutter-page-lg)', display: 'flex', alignItems: 'center', gap: 32
      }}>
        <Logo size={48} src={logoSrc} href="#home"
          onClick={e => { e.preventDefault(); onNavigate && onNavigate(items[0] && items[0].id); }} />
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28, marginLeft: 'auto' }}>
          {items.map(item => (
            <a key={item.id} href={'#' + item.id}
              onClick={e => { e.preventDefault(); onNavigate && onNavigate(item.id); }}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)',
                fontSize: 15, textDecoration: 'none', paddingBottom: 3,
                color: active === item.id ? 'var(--shine-blue)' : 'var(--root-navy)',
                borderBottom: '2px solid ' + (active === item.id ? 'var(--signal-yellow)' : 'transparent'),
                transition: 'color var(--dur-fast) var(--ease-standard)'
              }}>{item.label}</a>
          ))}
        </nav>
        <a href={'tel:' + phone.replace(/\s/g, '')} style={{
          display: 'inline-flex', alignItems: 'center', gap: 7, textDecoration: 'none',
          fontFamily: 'var(--font-body)', fontWeight: 'var(--weight-medium)', fontSize: 15,
          fontVariantNumeric: 'tabular-nums', color: 'var(--root-navy)'
        }}>
          <Icon name="phone" size={17} style={{ color: 'var(--shine-blue)' }} />{phone}
        </a>
        <Button size="sm" onClick={() => onNavigate && onNavigate('contact')}>Book an appointment</Button>
        <span style={{ display: 'none' }}>
          <IconButton name={menu ? 'x' : 'menu'} label="Menu" onClick={() => setMenu(!menu)} />
        </span>
      </div>
    </header>
  );
}
