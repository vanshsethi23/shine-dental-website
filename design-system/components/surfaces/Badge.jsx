import React from 'react';

const tones = {
  blue: { background: 'var(--blue-tint-1)', color: 'var(--shine-blue)' },
  navy: { background: 'var(--root-navy)', color: 'var(--enamel-white)' },
  yellow: { background: 'var(--signal-yellow)', color: 'var(--root-navy)' },
  success: { background: 'var(--status-success-bg)', color: 'var(--status-success)' },
  caution: { background: 'var(--status-caution-bg)', color: 'var(--status-caution)' },
  danger: { background: 'var(--status-danger-bg)', color: 'var(--status-danger)' }
};

export function Badge({ children, tone = 'blue', style, ...rest }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
      fontSize: 12, letterSpacing: '0.02em', lineHeight: 1,
      padding: '6px 12px', borderRadius: 'var(--radius-pill)',
      ...(tones[tone] || tones.blue), ...style
    }} {...rest}>{children}</span>
  );
}
