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

function AboutScreen({ go }) {
  return (
    <div>
      <Section tight>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 56, alignItems: 'center' }}>
          <MediaPlaceholder ratio="4 / 5" caption="Dr Yogesh Sethi, portrait — clinic-white background, natural light" />
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
            <Eyebrow>About the clinic</Eyebrow>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--size-display)', lineHeight: 'var(--lh-display)', letterSpacing: 'var(--ls-display)', color: 'var(--text-heading)' }}>Established 2014 by Dr Yogesh Sethi</h1>
            <span style={{ width: 64, height: 4, borderRadius: 2, background: 'var(--signal-yellow)' }} />
            <p style={{ margin: 0, fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)', maxWidth: 'var(--measure-body)' }}>Shine Dental Care & Implant Centre in New Delhi is one of the leading dental clinics of Delhi. We believe in providing comprehensive dental solutions that go beyond mere treatments — we offer an experience that transforms the way you perceive dental care.</p>
            <p style={{ margin: 0, fontSize: 'var(--size-body-lg)', lineHeight: 'var(--lh-body)', maxWidth: 'var(--measure-body)', color: 'var(--text-muted)' }}>Our commitment to excellence and personalised service has made us a trusted one-stop destination for individuals, both local and from across the country and the world.</p>
            <Button onClick={() => go('contact')}>Book an appointment</Button>
          </div>
        </div>
      </Section>
      <Section tone="paper" tight>
        <SectionHeading eyebrow="Inside the clinic" title="Where you will be seen"
          intro="Photography of the operatories, reception and sterilisation area is needed from the clinic." />
        <Grid cols={3}>
          <MediaPlaceholder ratio="4 / 3" caption="Reception, shot wide and tidy" />
          <MediaPlaceholder ratio="4 / 3" caption="Operatory with the chair, lit naturally" />
          <MediaPlaceholder ratio="4 / 3" caption="Sterilisation area" />
        </Grid>
      </Section>
      <Section tight>
        <SectionHeading eyebrow="In patients' words" title="What people say afterwards"
          intro="Placeholders. Replace with real, attributed reviews — this brand does not write its own testimonials." />
        <Grid cols={3}>
          {[1, 2, 3].map(i => (
            <Testimonial key={i} quote="Placeholder for a real patient review, used with permission."
              name="Patient name" detail="Treatment · Month 2024" />
          ))}
        </Grid>
      </Section>
      <CTABand eyebrow="Your Smile · Our Passion" title="Trust us to illuminate your smile"
        intro="Visit Shine Dental for your dental treatment and your journey to a healthier, more radiant smile begins."
        action={{ label: 'Book an appointment', onClick: () => go('contact') }} />
    </div>
  );
}
window.AboutScreen = AboutScreen;
