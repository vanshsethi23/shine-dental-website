import React from 'react';

export function Field({ label, htmlFor, hint, error, required = false, children, style, ...rest }) {
  return (
    <div style={{ display: 'grid', gap: 6, ...style }} {...rest}>
      {label && (
        <label htmlFor={htmlFor} style={{
          fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)',
          fontSize: 14, color: 'var(--root-navy)'
        }}>
          {label}{required && <span style={{ color: 'var(--shine-blue)' }}> *</span>}
        </label>
      )}
      {children}
      {(error || hint) && (
        <span style={{
          fontSize: 'var(--size-caption)', lineHeight: 'var(--lh-caption)',
          color: error ? 'var(--status-danger)' : 'var(--text-muted)'
        }}>{error || hint}</span>
      )}
    </div>
  );
}
