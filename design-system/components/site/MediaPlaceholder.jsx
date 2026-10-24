import React from 'react';
import { Icon } from './Icon.jsx';

export function MediaPlaceholder({ caption, ratio = '16 / 9', radius = 'var(--radius-lg)', style, ...rest }) {
  return (
    <div style={{
      aspectRatio: ratio, width: '100%', borderRadius: radius,
      background: 'var(--surface-sunken)', border: '1px dashed var(--line-strong)',
      display: 'grid', placeItems: 'center', padding: 24, boxSizing: 'border-box',
      textAlign: 'center', ...style
    }} {...rest}>
      <span style={{ display: 'grid', gap: 8, justifyItems: 'center', color: 'var(--clinical-grey)' }}>
        <Icon name="image" size={26} />
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)',
          fontSize: 13, letterSpacing: '0.02em', maxWidth: '34ch', lineHeight: 1.45
        }}>{caption}</span>
      </span>
    </div>
  );
}
