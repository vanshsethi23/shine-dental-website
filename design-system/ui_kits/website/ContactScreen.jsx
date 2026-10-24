const { Button, IconButton, Link, Field, Input, Textarea, Select, Checkbox, Radio,
  Card, TreatmentCard, Badge, Eyebrow, SectionHeading, Stat, Accordion, Divider,
  Logo, Icon, MediaPlaceholder, Hero, Testimonial, CTABand } = window.ShineDentalDesignSystem_e420c1;
const T = window.SHINE_TREATMENTS, CLINIC = window.SHINE_CLINIC;
const Section = ({ children, tone, tight, ...rest }) => (
  <section style={{ background: tone === 'paper' ? 'var(--surface-sunken)' : 'var(--surface-page)' }} {...rest}>
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto',
      padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' var(--gutter-page-lg)',
      display: 'grid', gap: 40 }}>{children}</div>
  </section>
);
const Grid = ({ cols = 3, gap = 24, children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(' + cols + ', 1fr)', gap }}>{children}</div>
);

function ContactScreen() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', tel: '', treatment: '', time: '', reason: '', visit: 'new', wa: true });
  const [err, setErr] = React.useState({});
  const set = k => e => setForm({ ...form, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!/^[0-9+\s]{10,}$/.test(form.tel)) next.tel = 'Enter a 10-digit mobile number.';
    setErr(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  return (
    <div>
      <Section tight>
        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 56, alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
            <SectionHeading eyebrow="Appointments" title="Book a consultation"
              intro="Reception confirms every request by phone, usually within the hour. For a same-day emergency, call instead." />
            <Card style={{ width: '100%' }}>
              {sent ? (
                <div style={{ display: 'grid', gap: 14, justifyItems: 'start' }}>
                  <Badge tone="success">Request received</Badge>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)', fontSize: 24, color: 'var(--root-navy)' }}>Thank you, {form.name.split(' ')[0]}.</h3>
                  <p style={{ margin: 0, fontSize: 'var(--size-body)', lineHeight: 'var(--lh-body)', color: 'var(--text-muted)', maxWidth: '46ch' }}>
                    Reception will call {form.tel} to confirm your slot. If you need to be seen today, call the clinic directly.
                  </p>
                  <Button variant="secondary" onClick={() => { setSent(false); setForm({ ...form, name: '', tel: '', reason: '' }); }}>Book another appointment</Button>
                </div>
              ) : (
                <form onSubmit={submit} style={{ display: 'grid', gap: 18 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                    <Field label="Full name" htmlFor="name" required error={err.name}>
                      <Input id="name" value={form.name} onChange={set('name')} invalid={!!err.name} placeholder="Your name" />
                    </Field>
                    <Field label="Mobile number" htmlFor="tel" required error={err.tel} hint={err.tel ? undefined : 'We only use this to confirm your slot.'}>
                      <Input id="tel" inputMode="tel" value={form.tel} onChange={set('tel')} invalid={!!err.tel} placeholder="+91" />
                    </Field>
                    <Field label="Treatment" htmlFor="tr" hint="Not sure? Leave it and we will advise.">
                      <Select id="tr" placeholder="Not sure yet" value={form.treatment} onChange={set('treatment')} options={T.map(t => t.name)} />
                    </Field>
                    <Field label="Preferred time" htmlFor="pt">
                      <Select id="pt" value={form.time} onChange={set('time')} options={['Morning · 10:00–13:00', 'Afternoon · 13:00–16:00', 'Evening · 16:00–20:00']} />
                    </Field>
                  </div>
                  <Field label="What would you like to be seen for?" htmlFor="r">
                    <Textarea id="r" rows={3} value={form.reason} onChange={set('reason')} placeholder="A short description is enough." />
                  </Field>
                  <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
                    <Radio id="v1" name="visit" value="new" checked={form.visit === 'new'} onChange={set('visit')} label="First visit" />
                    <Radio id="v2" name="visit" value="ret" checked={form.visit === 'ret'} onChange={set('visit')} label="Returning patient" />
                  </div>
                  <Checkbox id="wa" checked={form.wa} onChange={e => setForm({ ...form, wa: e.target.checked })} label="Send my appointment reminder on WhatsApp" />
                  <Button type="submit" size="lg" block>Request an appointment</Button>
                </form>
              )}
            </Card>
          </div>
          <div style={{ display: 'grid', gap: 20 }}>
            <Card tone="paper" style={{ display: 'grid', gap: 16 }}>
              {[{ icon: 'phone', label: 'Reception', value: CLINIC.phone },
                { icon: 'map-pin', label: 'Clinic', value: CLINIC.address },
                { icon: 'clock', label: 'Hours', value: CLINIC.hours.map(h => h.days + '  ' + h.time).join('\n') }].map(row => (
                <div key={row.label} style={{ display: 'flex', gap: 12 }}>
                  <span style={{ color: 'var(--shine-blue)', display: 'flex', marginTop: 3 }}><Icon name={row.icon} size={20} /></span>
                  <span>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--size-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{row.label}</span>
                    <span style={{ display: 'block', whiteSpace: 'pre-line', fontSize: 'var(--size-body)', lineHeight: 1.55, fontVariantNumeric: 'tabular-nums', color: 'var(--root-navy)' }}>{row.value}</span>
                  </span>
                </div>
              ))}
              <Divider />
              <div style={{ display: 'flex', gap: 8 }}>
                <IconButton name="phone" label="Call the clinic" variant="filled" />
                <IconButton name="message-circle" label="WhatsApp the clinic" />
                <IconButton name="map-pin" label="Directions" />
              </div>
            </Card>
            <MediaPlaceholder ratio="4 / 3" caption="Map of the clinic location — needs the confirmed address" />
          </div>
        </div>
      </Section>
    </div>
  );
}
window.ContactScreen = ContactScreen;
