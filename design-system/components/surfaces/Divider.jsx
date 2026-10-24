import React from 'react';

export function Divider({ tone = 'soft', style, ...rest }) {
  const colors = { soft: 'var(--line-soft)', base: 'var(--line)', strong: 'var(--line-strong)', onDark: 'rgba(255,255,255,.18)' };
  return <hr style={{ border: 'none', borderTop: '1px solid ' + (colors[tone] || colors.soft), margin: 0, ...style }} {...rest} />;
}
