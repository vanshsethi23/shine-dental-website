import React from 'react';

export function Eyebrow({ children, onDark = false, style, ...rest }) {
  return (
    <span style={{
      display: 'block',
      fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-label)', letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: onDark ? 'var(--signal-yellow)' : 'var(--shine-blue)',
      ...style
    }} {...rest}>{children}</span>
  );
}
