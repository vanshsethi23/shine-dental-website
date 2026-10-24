import React from 'react';

export function Switch({ label, checked = false, onChange, disabled = false, id, style, ...rest }) {
  return (
    <label htmlFor={id} style={{
      display: 'flex', alignItems: 'center', gap: 12, minHeight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer', ...style
    }} {...rest}>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
      <span style={{
        width: 44, height: 26, flex: 'none', borderRadius: 'var(--radius-pill)', padding: 3,
        background: disabled ? 'var(--action-disabled-bg)' : checked ? 'var(--shine-blue)' : 'var(--blue-tint-2)',
        transition: 'background var(--dur-base) var(--ease-standard)'
      }}>
        <span style={{
          display: 'block', width: 20, height: 20, borderRadius: 'var(--radius-circle)',
          background: 'var(--enamel-white)', boxShadow: 'var(--shadow-1)',
          transform: checked ? 'translateX(18px)' : 'translateX(0)',
          transition: 'transform var(--dur-base) var(--ease-standard)'
        }} />
      </span>
      <span style={{ fontSize: 'var(--size-body)', color: disabled ? 'var(--action-disabled-fg)' : 'var(--text-body)' }}>{label}</span>
    </label>
  );
}
