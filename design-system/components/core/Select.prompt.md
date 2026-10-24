One-line: treatment / time-slot picker in the standard field skin.

```jsx
<Field label="Treatment" htmlFor="t">
  <Select id="t" placeholder="Not sure yet" options={['Teeth Scaling','Root Canal Treatment (RCT)','Dental Implants']} />
</Field>
```

Treatment names keep their full form, abbreviation included. Chevron is the Lucide `chevron-down` glyph in Shine Blue.
