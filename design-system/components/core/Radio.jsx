import React from 'react';

export function Radio({ label, name, value, checked, onChange, disabled = false, id, style, ...rest }) {
  return (
    <label htmlFor={id} style={{
      display: 'flex', alignItems: 'center', gap: 10, minHeight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer', ...style
    }} {...rest}>
      <input id={id} type="radio" name={name} value={value} checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
      <span style={{
        width: 22, height: 22, flex: 'none', borderRadius: 'var(--radius-circle)',
        border: '1px solid ' + (checked ? 'var(--shine-blue)' : 'var(--border-field)'),
        background: 'var(--enamel-white)', display: 'grid', placeItems: 'center',
        transition: 'border-color var(--dur-fast) var(--ease-standard)'
      }}>
        {checked && <span style={{ width: 11, height: 11, borderRadius: 'var(--radius-circle)', background: 'var(--shine-blue)' }} />}
      </span>
      <span style={{ fontSize: 'var(--size-body)', color: disabled ? 'var(--action-disabled-fg)' : 'var(--text-body)' }}>{label}</span>
    </label>
  );
}
