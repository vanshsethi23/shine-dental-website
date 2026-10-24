One-line: the page opener — display headline, the yellow rule, one paragraph, one primary action.

```jsx
<Hero eyebrow="New Delhi · Since 2014" title="Your Smile is Our Passion"
  intro="Comprehensive dental care in one place, from a routine scaling to full-mouth rehabilitation."
  primaryAction={{ label: 'Book an appointment', onClick: book }}
  secondaryAction={{ label: 'See all treatments' }}
  media={<MediaPlaceholder caption="Patient smiling in the operatory" />} />
```

Headline 46px max, one line of intro thinking, two actions maximum. White background — the gradient in the source files is retired. Drop `media` for interior page headers.
