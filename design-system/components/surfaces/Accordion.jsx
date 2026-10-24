import React from 'react';
import { Icon } from '../site/Icon.jsx';

export function Accordion({ items = [], defaultOpen = 0, style, ...rest }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div style={{ display: 'grid', gap: 12, ...style }} {...rest}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{
            background: 'var(--surface-card)', border: '1px solid var(--border-card)',
            borderRadius: 'var(--radius-md)', boxShadow: isOpen ? 'var(--shadow-2)' : 'none',
            transition: 'box-shadow var(--dur-base) var(--ease-standard)'
          }}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: 16, padding: '18px 20px', background: 'transparent', border: 'none',
                cursor: 'pointer', textAlign: 'left',
                fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)',
                fontSize: 'var(--size-subhead)', lineHeight: 'var(--lh-subhead)', color: 'var(--text-heading)'
              }}
            >
              {item.question}
              <span style={{ color: 'var(--shine-blue)', display: 'flex', flex: 'none', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-standard)' }}>
                <Icon name="chevron-down" size={20} />
              </span>
            </button>
            <div style={{
              display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr',
              transition: 'grid-template-rows var(--dur-base) var(--ease-standard)'
            }}>
              <div style={{ overflow: 'hidden' }}>
                <p style={{
                  margin: 0, padding: '0 20px 20px', maxWidth: 'var(--measure-body)',
                  fontSize: 'var(--size-body)', lineHeight: 'var(--lh-body)', color: 'var(--text-muted)'
                }}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
