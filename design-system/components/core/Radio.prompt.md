One-line: single choice from two or three short options — visit type, preferred half of the day.

```jsx
<Radio id="new" name="visit" value="new" checked={v === 'new'} onChange={e => setV(e.target.value)} label="First visit" />
<Radio id="ret" name="visit" value="ret" checked={v === 'ret'} onChange={e => setV(e.target.value)} label="Returning patient" />
```

Circle echoes the badge. Use `Select` past four options.
