import React from 'react';

export function Stat({ value, label, onDark = false, style, ...rest }) {
  return (
    <div style={{ display: 'grid', gap: 4, ...style }} {...rest}>
      <span style={{
        fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
        fontSize: 40, lineHeight: 1.05, letterSpacing: 'var(--ls-headline)',
        fontVariantNumeric: 'tabular-nums',
        color: onDark ? 'var(--signal-yellow)' : 'var(--shine-blue)'
      }}>{value}</span>
      <span style={{
        fontSize: 'var(--size-caption)', lineHeight: 'var(--lh-caption)',
        color: onDark ? 'rgba(255,255,255,.78)' : 'var(--text-muted)'
      }}>{label}</span>
    </div>
  );
}
