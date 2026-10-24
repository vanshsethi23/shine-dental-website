import React from 'react';

/**
 * Lucide, loaded from CDN and masked so the glyph inherits currentColor.
 * SUBSTITUTION: the brand pack ships no icon set — see readme.md > Iconography.
 */
const LUCIDE = 'https://unpkg.com/lucide-static@0.544.0/icons/';

export function Icon({ name, size = 20, style, ...rest }) {
  const url = LUCIDE + name + '.svg';
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block', width: size, height: size, flex: 'none',
        backgroundColor: 'currentColor',
        WebkitMaskImage: 'url(' + url + ')', maskImage: 'url(' + url + ')',
        WebkitMaskSize: 'contain', maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center', maskPosition: 'center',
        ...style
      }}
      {...rest}
    />
  );
}
