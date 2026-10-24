import React from 'react';

export function Textarea({ invalid = false, rows = 4, style, onFocus, onBlur, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <textarea
      rows={rows}
      onFocus={e => { setFocus(true); onFocus && onFocus(e); }}
      onBlur={e => { setFocus(false); onBlur && onBlur(e); }}
      style={{ ...{
    width: '100%', boxSizing: 'border-box',
    fontFamily: 'var(--font-body)', fontSize: 'var(--size-body)', lineHeight: 1.5,
    color: 'var(--text-body)', background: invalid ? 'var(--status-danger-bg)' : 'var(--surface-sunken)',
    border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-field)'),
    borderRadius: 'var(--radius-md)', padding: '12px 14px',
    boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-inset-field)',
    outline: 'none',
    transition: 'border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)'
  }, resize: 'vertical', ...style }}
      {...rest}
    />
  );
}
