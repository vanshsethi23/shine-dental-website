import React from 'react';
import { Logo } from './Logo.jsx';
import { Icon } from './Icon.jsx';
import { Divider } from '../surfaces/Divider.jsx';

export function SiteFooter({ phone = '+91 98110 12345', address, hours = [], columns = [], logoSrc, style, ...rest }) {
  return (
    <footer style={{ background: 'var(--root-navy)', color: 'rgba(255,255,255,.82)', ...style }} {...rest}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '64px var(--gutter-page-lg) 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 48 }}>
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
            <Logo size={56} onDark tagline src={logoSrc} />
            <p style={{ margin: 0, fontSize: 'var(--size-body)', lineHeight: 'var(--lh-body)', maxWidth: '34ch' }}>{address}</p>
            <a href={'tel:' + phone.replace(/\s/g, '')} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
              color: 'var(--enamel-white)', fontFamily: 'var(--font-display)',
              fontWeight: 'var(--weight-semibold)', fontSize: 18, fontVariantNumeric: 'tabular-nums'
            }}><Icon name="phone" size={18} style={{ color: 'var(--signal-yellow)' }} />{phone}</a>
          </div>
          {columns.map(col => (
            <div key={col.title} style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
                fontSize: 'var(--size-label)', letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase', color: 'var(--signal-yellow)'
              }}>{col.title}</span>
              {col.links.map(l => (
                <a key={l} href="#" style={{ color: 'rgba(255,255,255,.82)', textDecoration: 'none', fontSize: 'var(--size-body)' }}>{l}</a>
              ))}
            </div>
          ))}
          {hours.length > 0 && (
            <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
                fontSize: 'var(--size-label)', letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase', color: 'var(--signal-yellow)'
              }}>Clinic hours</span>
              {hours.map(h => (
                <span key={h.days} style={{ fontSize: 'var(--size-body)', fontVariantNumeric: 'tabular-nums' }}>
                  {h.days} &nbsp;{h.time}
                </span>
              ))}
            </div>
          )}
        </div>
        <Divider tone="onDark" style={{ margin: '40px 0 20px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, fontSize: 'var(--size-caption)', color: 'rgba(255,255,255,.6)' }}>
          <span>© {new Date().getFullYear()} Shine Dental Care &amp; Implant Centre, New Delhi</span>
          <span>Dr Yogesh Sethi · Practising since 2014</span>
        </div>
      </div>
    </footer>
  );
}
