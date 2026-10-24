import React from 'react';
import { Icon } from '../site/Icon.jsx';

export function Select({ options = [], invalid = false, placeholder, style, onFocus, onBlur, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <span style={{ position: 'relative', display: 'block' }}>
      <select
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
  }, appearance: 'none', paddingRight: 42, cursor: 'pointer', ...style }}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => {
          const value = typeof o === 'string' ? o : o.value;
          const label = typeof o === 'string' ? o : o.label;
          return <option key={value} value={value}>{label}</option>;
        })}
      </select>
      <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--shine-blue)', pointerEvents: 'none', display: 'flex' }}>
        <Icon name="chevron-down" size={18} />
      </span>
    </span>
  );
}
