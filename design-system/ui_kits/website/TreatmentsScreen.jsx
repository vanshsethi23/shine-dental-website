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

function TreatmentsScreen({ go }) {
  const [q, setQ] = React.useState('');
  const list = T.filter(t => t.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <Section tight>
        <div style={{ display: 'grid', gap: 24 }}>
          <SectionHeading eyebrow="Treatments" title="Everything we treat, in one place"
            intro="Eleven treatments, all under one roof. If you are not sure which you need, book a consultation and we will advise." />
          <div style={{ maxWidth: 380 }}>
            <Field label="Find a treatment" htmlFor="q">
              <Input id="q" value={q} onChange={e => setQ(e.target.value)} placeholder="Implants, scaling, braces…" />
            </Field>
          </div>
        </div>
        <Grid cols={3}>{list.map(t => (
          <TreatmentCard key={t.slug} name={t.name} description={t.description} icon={t.icon}
            onClick={() => go('treatment', t.slug)} style={{ cursor: 'pointer' }} />
        ))}</Grid>
        {list.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No treatment matches that. Book a consultation and we will point you to the right one.</p>}
      </Section>
      <CTABand tone="navy" title="Not sure what you need?"
        intro="A consultation takes about twenty minutes and ends with a written plan."
        action={{ label: 'Book an appointment', onClick: () => go('contact') }} />
    </div>
  );
}
window.TreatmentsScreen = TreatmentsScreen;
