One-line: consent lines and multi-select, 22px square with a real `check` glyph (never the ✓ character).

```jsx
<Checkbox id="wa" checked={ok} onChange={e => setOk(e.target.checked)}
  label="Send my appointment reminder on WhatsApp" />
```

Row height is 44px so it stays tappable. Label sits to the right and is clickable.
