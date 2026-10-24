import React from 'react';
import { Icon } from './Icon.jsx';

export function Testimonial({ quote, name, detail, rating = 5, style, ...rest }) {
  return (
    <figure style={{
      margin: 0, background: 'var(--surface-card)', border: '1px solid var(--border-card)',
      borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-2)', padding: 24,
      display: 'grid', gap: 14, ...style
    }} {...rest}>
      <span style={{ display: 'flex', gap: 3, color: 'var(--signal-yellow)' }}>
        {Array.from({ length: rating }).map((_, i) => <Icon key={i} name="star" size={16} />)}
      </span>
      <blockquote style={{
        margin: 0, fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)',
        color: 'var(--text-body)', maxWidth: 'var(--measure-body)'
      }}>{quote}</blockquote>
      <figcaption style={{ display: 'grid', gap: 2 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)', fontSize: 15, color: 'var(--root-navy)' }}>{name}</span>
        <span style={{ fontSize: 'var(--size-caption)', color: 'var(--text-muted)' }}>{detail}</span>
      </figcaption>
    </figure>
  );
}
