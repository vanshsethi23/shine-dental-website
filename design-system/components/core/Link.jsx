import React from 'react';
import { Icon } from '../site/Icon.jsx';

export function Link({ children, href = '#', onBlue = false, arrow = false, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 14,
        color: onBlue ? 'var(--enamel-white)' : hover ? 'var(--text-link-hover)' : 'var(--text-link)',
        textDecoration: hover ? 'underline' : 'none',
        textDecorationColor: 'currentColor', textUnderlineOffset: 3,
        transition: 'color var(--dur-fast) var(--ease-standard)', ...style
      }}
      {...rest}
    >
      {children}
      {arrow && <Icon name="arrow-right" size={16} style={{ transform: hover ? 'translateX(2px)' : 'none', transition: 'transform var(--dur-fast) var(--ease-standard)' }} />}
    </a>
  );
}
