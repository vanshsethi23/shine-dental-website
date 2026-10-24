import React from 'react';
import { Eyebrow } from './Eyebrow.jsx';

export function SectionHeading({ eyebrow, title, intro, align = 'left', onDark = false, rule = true, style, ...rest }) {
  const centred = align === 'center';
  return (
    <div style={{
      display: 'grid', gap: 12, textAlign: centred ? 'center' : 'left',
      justifyItems: centred ? 'center' : 'start',
      maxWidth: centred ? 720 : undefined, marginInline: centred ? 'auto' : undefined,
      ...style
    }} {...rest}>
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <h2 style={{
        fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
        fontSize: 'var(--size-headline)', lineHeight: 'var(--lh-headline)',
        letterSpacing: 'var(--ls-headline)',
        color: onDark ? 'var(--enamel-white)' : 'var(--text-heading)', margin: 0
      }}>{title}</h2>
      {rule && <span style={{ width: 48, height: 4, borderRadius: 2, background: 'var(--signal-yellow)' }} />}
      {intro && <p style={{
        fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)', maxWidth: 'var(--measure-body)',
        color: onDark ? 'rgba(255,255,255,.82)' : 'var(--text-muted)', margin: 0
      }}>{intro}</p>}
    </div>
  );
}
