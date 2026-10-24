One-line: the label/hint/error wrapper every form control sits inside.

```jsx
<Field label="Mobile number" htmlFor="tel" required hint="We only use this to confirm your slot.">
  <Input id="tel" type="tel" placeholder="+91" />
</Field>
```

Labels are Poppins Medium 14px sentence case. `error` replaces `hint`. Never rely on placeholder text as the label.
