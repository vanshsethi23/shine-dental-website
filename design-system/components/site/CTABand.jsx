import React from 'react';
import { Button } from '../core/Button.jsx';
import { Eyebrow } from '../surfaces/Eyebrow.jsx';

export function CTABand({ eyebrow, title, intro, action, secondary, tone = 'blue', style, ...rest }) {
  return (
    <section style={{
      background: tone === 'navy' ? 'var(--surface-brand-deep)' : 'var(--surface-brand)', ...style
    }} {...rest}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto',
        padding: 'var(--section-y-tight) var(--gutter-page-lg)',
        display: 'flex', gap: 40, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap'
      }}>
        <div style={{ display: 'grid', gap: 12, maxWidth: '52ch' }}>
          {eyebrow && <Eyebrow onDark>{eyebrow}</Eyebrow>}
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
            fontSize: 'var(--size-headline)', lineHeight: 'var(--lh-headline)',
            letterSpacing: 'var(--ls-headline)', color: 'var(--enamel-white)', margin: 0
          }}>{title}</h2>
          {intro && <p style={{ margin: 0, fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)', color: 'rgba(255,255,255,.85)' }}>{intro}</p>}
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {action && <Button size="lg" variant="onBlue" onClick={action.onClick}>{action.label}</Button>}
          {secondary && <Button size="lg" variant="ghost" style={{ color: 'var(--enamel-white)', border: '1px solid rgba(255,255,255,.45)' }} onClick={secondary.onClick}>{secondary.label}</Button>}
        </div>
      </div>
    </section>
  );
}
