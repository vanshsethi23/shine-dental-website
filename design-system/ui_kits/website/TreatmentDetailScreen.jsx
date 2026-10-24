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

function Steps({ items }) {
  return <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 18 }}>
    {items.map((s, i) => (
      <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <span style={{
          width: 32, height: 32, flex: 'none', borderRadius: 'var(--radius-circle)',
          background: 'var(--shine-blue)', color: 'var(--enamel-white)',
          fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 14,
          display: 'grid', placeItems: 'center'
        }}>{i + 1}</span>
        <span>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)', fontSize: 17, color: 'var(--root-navy)' }}>{s.title}</span>
          <span style={{ display: 'block', marginTop: 4, fontSize: 'var(--size-body)', lineHeight: 'var(--lh-body)', color: 'var(--text-muted)', maxWidth: '54ch' }}>{s.body}</span>
        </span>
      </li>
    ))}
  </ol>;
}

function TreatmentDetailScreen({ go, slug }) {
  const t = T.find(x => x.slug === slug) || T[3];
  const related = T.filter(x => x.slug !== t.slug).slice(0, 3);
  return (
    <div>
      <Section tight>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 56, alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
            <Link href="#treatments" onClick={e => { e.preventDefault(); go('treatments'); }}>← All treatments</Link>
            <Eyebrow>Treatment</Eyebrow>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--size-display)', lineHeight: 'var(--lh-display)', letterSpacing: 'var(--ls-display)', color: 'var(--text-heading)' }}>{t.name}</h1>
            <span style={{ width: 64, height: 4, borderRadius: 2, background: 'var(--signal-yellow)' }} />
            {t.lead && <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)', fontSize: 22, color: 'var(--shine-blue)' }}>{t.lead}</p>}
            <p style={{ margin: 0, fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)', maxWidth: 'var(--measure-body)', color: 'var(--text-body)' }}>{t.description}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Badge>Consultation first</Badge><Badge tone="blue">Written plan</Badge><Badge tone="yellow">Open today</Badge>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
              <Button onClick={() => go('contact')}>Book an appointment</Button>
              <Button variant="secondary" iconLeft={<Icon name="phone" size={18} />} href={'tel:' + CLINIC.phone.replace(/\s/g, '')}>Call the clinic</Button>
            </div>
          </div>
          <Card padding={0} style={{ overflow: 'hidden', width: '100%' }}>
            <MediaPlaceholder ratio="4 / 3" radius="0" caption={'Clinical photograph for ' + t.name + ' — needed from the clinic'} style={{ border: 'none' }} />
            <div style={{ padding: 20, display: 'grid', gap: 12 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--size-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>At a glance</span>
              {[['Visits', '2 (to be confirmed)'], ['Time in the chair', '45–60 minutes'], ['Fee', 'Confirmed at consultation']].map(([k, v]) => (
                <React.Fragment key={k}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 'var(--size-body)' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--root-navy)' }}>{v}</span>
                  </div>
                  <Divider />
                </React.Fragment>
              ))}
              <small>Figures are placeholders until the clinic confirms them.</small>
            </div>
          </Card>
        </div>
      </Section>
      <Section tone="paper" tight>
        <SectionHeading eyebrow="What happens" title="Your visits, step by step" />
        <Steps items={[
          { title: 'Consultation and X-ray', body: 'We examine the tooth, take an X-ray where needed, and write down what we recommend and what it costs before anything begins.' },
          { title: 'The treatment itself', body: 'The tooth is numbed first. You will feel pressure but not pain, and we tell you what we are doing as we go.' },
          { title: 'Review', body: 'A short follow-up to check healing. Soreness for a day or two afterwards is normal; call us if it lasts longer.' }
        ]} />
      </Section>
      <Section tight>
        <SectionHeading eyebrow="Also treated here" title="Other treatments" />
        <Grid cols={3}>{related.map(r => (
          <TreatmentCard key={r.slug} name={r.name} description={r.description} icon={r.icon}
            onClick={() => go('treatment', r.slug)} style={{ cursor: 'pointer' }} />
        ))}</Grid>
      </Section>
    </div>
  );
}
window.TreatmentDetailScreen = TreatmentDetailScreen;
