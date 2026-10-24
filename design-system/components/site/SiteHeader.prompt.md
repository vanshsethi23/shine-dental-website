One-line: the clinic site header — sticky, opaque, 72px, with the phone number and "Book an appointment" always in view.

```jsx
<SiteHeader
  items={[{id:'home',label:'Home'},{id:'treatments',label:'Treatments'},{id:'about',label:'About'},{id:'contact',label:'Contact'}]}
  active="home" scrolled={scrolled} onNavigate={setPage} logoSrc="../../assets/logo-badge.png" />
```

Active item is marked with a 2px Signal Yellow underline — the accent's other functional use. It never frosts; it is opaque white with a border.
