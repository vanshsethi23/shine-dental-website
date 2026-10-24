One-line: the clinic's action button — use `primary` for the single booking action in a view, `secondary` for everything beside it, `onBlue` on blue or navy bands.

```jsx
<Button href="#book" iconLeft={<Icon name="calendar-check" />}>Book an appointment</Button>
<Button variant="secondary" size="sm">View all treatments</Button>
<Button variant="onBlue" size="lg">Call +91 98110 12345</Button>
```

Variants: `primary` `secondary` `ghost` `onBlue`. Sizes `sm` `md` `lg`. `block` for mobile forms. Hover darkens the fill (never lightens, never fades opacity); press adds `scale(0.985)`. Disabled uses the tint fill, not opacity. Label in sentence case — "Book an appointment", not "BOOK NOW".
