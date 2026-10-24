import React from 'react';
import { Icon } from '../site/Icon.jsx';

export function Checkbox({ label, checked, onChange, disabled = false, id, style, ...rest }) {
  return (
    <label htmlFor={id} style={{
      display: 'flex', alignItems: 'flex-start', gap: 10, minHeight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer', ...style
    }} {...rest}>
      <input id={id} type="checkbox" checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
      <span style={{
        width: 22, height: 22, flex: 'none', marginTop: 1,
        borderRadius: 'var(--radius-xs)',
        border: '1px solid ' + (checked ? 'var(--shine-blue)' : 'var(--border-field)'),
        background: disabled ? 'var(--action-disabled-bg)' : checked ? 'var(--shine-blue)' : 'var(--enamel-white)',
        color: 'var(--enamel-white)', display: 'grid', placeItems: 'center',
        transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)'
      }}>
        {checked && <Icon name="check" size={14} />}
      </span>
      <span style={{ fontSize: 'var(--size-body)', lineHeight: 1.5, color: disabled ? 'var(--action-disabled-fg)' : 'var(--text-body)' }}>{label}</span>
    </label>
  );
}
