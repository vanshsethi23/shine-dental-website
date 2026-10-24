import React from 'react';

export function Card({ children, tone = 'white', interactive = false, padding = 24, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const onPaper = tone === 'paper';
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: onPaper ? 'var(--surface-sunken)' : 'var(--surface-card)',
        border: '1px solid var(--border-card)',
        borderRadius: 'var(--radius-md)',
        boxShadow: onPaper ? 'none' : interactive && hover ? 'var(--shadow-3)' : 'var(--shadow-2)',
        padding, boxSizing: 'border-box',
        transition: 'box-shadow var(--dur-base) var(--ease-standard)',
        ...style
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
