import React from 'react';
import { Card } from './Card.jsx';
import { Icon } from '../site/Icon.jsx';
import { Link } from '../core/Link.jsx';

export function TreatmentCard({ name, description, icon = 'sparkles', href = '#', tone = 'white', style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <Card
      tone={tone} interactive
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ display: 'flex', flexDirection: 'column', gap: 12, ...style }}
      {...rest}
    >
      <span style={{
        width: 44, height: 44, borderRadius: 'var(--radius-circle)',
        background: hover ? 'var(--shine-blue)' : 'var(--blue-tint-1)',
        color: hover ? 'var(--enamel-white)' : 'var(--shine-blue)',
        display: 'grid', placeItems: 'center',
        transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base) var(--ease-standard)'
      }}>
        <Icon name={icon} size={22} />
      </span>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)',
        fontSize: 'var(--size-subhead)', lineHeight: 'var(--lh-subhead)',
        color: 'var(--text-heading)', margin: 0
      }}>{name}</h3>
      <p style={{ fontSize: 'var(--size-body)', lineHeight: 'var(--lh-body)', color: 'var(--text-muted)', margin: 0, flex: 1 }}>{description}</p>
      <Link href={href} arrow style={{ marginTop: 4 }}>Read more</Link>
    </Card>
  );
}
