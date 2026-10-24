One-line: circular icon-only button for the five permitted unlabelled glyphs (phone, WhatsApp, location, menu, close).

```jsx
<IconButton name="phone" label="Call the clinic" variant="filled" />
<IconButton name="menu" label="Open menu" />
```

Hover fills a `--blue-tint-1` circle. Hit target is always ≥44px even when `size` is smaller. Anything else needs a text label — use `Button` with `iconLeft`.
