import React from 'react';

export function Logo({
  size = 56, wordmark = true, onDark = false, tagline = false,
  src = '../../assets/logo-badge.png', href = '#', style, ...rest
}) {
  const Tag = href ? 'a' : 'span';
  return (
    <Tag href={href || undefined} style={{
      display: 'inline-flex', alignItems: 'center', gap: 14,
      textDecoration: 'none', ...style
    }} {...rest}>
      <img src={src} alt="Shine Dental Care &amp; Implant Centre"
        style={{ width: size, height: size, flex: 'none', display: 'block' }} />
      {wordmark && (
        <span style={{ display: 'grid', gap: 3 }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
            fontSize: Math.max(14, Math.round(size * 0.3)), lineHeight: 1.15,
            letterSpacing: '-0.005em',
            color: onDark ? 'var(--enamel-white)' : 'var(--root-navy)'
          }}>Shine Dental Care</span>
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)',
            fontSize: Math.max(11, Math.round(size * 0.19)), letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: onDark ? 'var(--signal-yellow)' : 'var(--clinical-grey)'
          }}>{tagline ? 'Your Smile · Our Passion' : '\u0026 Implant Centre'}</span>
        </span>
      )}
    </Tag>
  );
}
