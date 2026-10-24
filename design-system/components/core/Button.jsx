import React from 'react';

const sizes = {
  sm: { fontSize: 13, padding: '9px 16px', gap: 6, icon: 16 },
  md: { fontSize: 15, padding: '13px 24px', gap: 8, icon: 18 },
  lg: { fontSize: 17, padding: '16px 32px', gap: 10, icon: 20 }
};

export function Button({
  children, variant = 'primary', size = 'md', disabled = false, block = false,
  iconLeft = null, iconRight = null, as = 'button', href, onClick, style, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = sizes[size] || sizes.md;
  const Tag = href ? 'a' : as;

  const skins = {
    primary: {
      background: press ? 'var(--action-primary-bg-press)' : hover ? 'var(--action-primary-bg-hover)' : 'var(--action-primary-bg)',
      color: 'var(--action-primary-fg)', border: '1px solid transparent'
    },
    secondary: {
      background: hover ? 'var(--blue-tint-1)' : 'var(--enamel-white)',
      color: 'var(--action-secondary-fg)', border: '1px solid var(--action-secondary-border)'
    },
    ghost: {
      background: hover ? 'var(--blue-tint-1)' : 'transparent',
      color: 'var(--action-secondary-fg)', border: '1px solid transparent'
    },
    onBlue: {
      background: press ? 'var(--blue-tint-2)' : hover ? 'var(--blue-tint-1)' : 'var(--enamel-white)',
      color: 'var(--shine-blue)', border: '1px solid transparent'
    }
  };

  const skin = disabled
    ? { background: 'var(--action-disabled-bg)', color: 'var(--action-disabled-fg)', border: '1px solid transparent' }
    : skins[variant] || skins.primary;

  return (
    <Tag
      href={disabled ? undefined : href}
      onClick={disabled ? undefined : onClick}
      disabled={Tag === 'button' ? disabled : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{
        display: block ? 'flex' : 'inline-flex', width: block ? '100%' : undefined,
        alignItems: 'center', justifyContent: 'center', gap: s.gap,
        fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)',
        fontSize: s.fontSize, lineHeight: 1.2, letterSpacing: '0.005em',
        padding: s.padding, borderRadius: 'var(--radius-pill)',
        textDecoration: 'none', whiteSpace: 'nowrap', boxSizing: 'border-box',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: press && !disabled ? 'scale(var(--press-scale))' : 'none',
        transition: 'background var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)',
        ...skin, ...style
      }}
      {...rest}
    >
      {iconLeft}{children}{iconRight}
    </Tag>
  );
}
