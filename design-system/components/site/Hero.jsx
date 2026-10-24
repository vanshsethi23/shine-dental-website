import React from 'react';
import { Eyebrow } from '../surfaces/Eyebrow.jsx';
import { Button } from '../core/Button.jsx';

export function Hero({ eyebrow, title, intro, primaryAction, secondaryAction, media, style, ...rest }) {
  return (
    <section style={{ background: 'var(--surface-page)', ...style }} {...rest}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto',
        padding: 'var(--section-y-tight) var(--gutter-page-lg)',
        display: 'grid', gridTemplateColumns: media ? '1.05fr 1fr' : '1fr',
        gap: 56, alignItems: 'center'
      }}>
        <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
            fontSize: 'var(--size-display)', lineHeight: 'var(--lh-display)',
            letterSpacing: 'var(--ls-display)', color: 'var(--text-heading)', margin: 0
          }}>{title}</h1>
          <span style={{ width: 64, height: 4, borderRadius: 2, background: 'var(--signal-yellow)' }} />
          {intro && <p style={{
            fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)',
            maxWidth: 'var(--measure-body)', color: 'var(--text-muted)', margin: 0
          }}>{intro}</p>}
          {(primaryAction || secondaryAction) && (
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              {primaryAction && <Button size="lg" onClick={primaryAction.onClick}>{primaryAction.label}</Button>}
              {secondaryAction && <Button size="lg" variant="secondary" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
            </div>
          )}
        </div>
        {media}
      </div>
    </section>
  );
}
