import React from 'react';
import { Icon } from '../site/Icon.jsx';

export function IconButton({ name, label, variant = 'ghost', size = 40, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const skins = {
    ghost: { background: hover ? 'var(--blue-tint-1)' : 'transparent', color: 'var(--shine-blue)' },
    filled: { background: hover ? 'var(--shine-blue-hover)' : 'var(--shine-blue)', color: 'var(--enamel-white)' },
    onBlue: { background: hover ? 'rgba(255,255,255,.18)' : 'transparent', color: 'var(--enamel-white)' }
  };
  return (
    <button
      aria-label={label} title={label}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        width: size, height: size, minWidth: 44, minHeight: 44,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        border: 'none', borderRadius: 'var(--radius-circle)', cursor: 'pointer',
        transition: 'background var(--dur-fast) var(--ease-standard)',
        ...(skins[variant] || skins.ghost), ...style
      }}
      {...rest}
    >
      <Icon name={name} size={Math.round(size * 0.5)} />
    </button>
  );
}
