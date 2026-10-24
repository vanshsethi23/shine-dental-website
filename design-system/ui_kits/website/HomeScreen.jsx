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

function TrustRow() {
  const items = [
    { icon: 'shield-check', title: 'One place for everything', body: 'Eleven treatments under one roof, from a routine scaling to full-mouth rehabilitation.' },
    { icon: 'stethoscope', title: 'Seen by Dr Sethi', body: 'The clinic has been led by Dr Yogesh Sethi since it opened in 2014.' },
    { icon: 'clock', title: 'Open six days a week', body: 'Mon–Sat 10:00–20:00, Sunday mornings for urgent appointments.' }
  ];
  return <Grid cols={3}>{items.map(i => (
    <Card key={i.title} tone="paper" style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
      <span style={{ color: 'var(--shine-blue)', display: 'flex' }}><Icon name={i.icon} size={28} /></span>
      <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)', fontSize: 'var(--size-subhead)', color: 'var(--text-heading)' }}>{i.title}</h3>
      <p style={{ margin: 0, fontSize: 'var(--size-body)', lineHeight: 'var(--lh-body)', color: 'var(--text-muted)' }}>{i.body}</p>
    </Card>
  ))}</Grid>;
}

function HomeScreen({ go }) {
  return (
    <div>
      <Hero
        eyebrow="New Delhi · Since 2014"
        title="Your Smile is Our Passion"
        intro="Comprehensive dental care in one place. We treat what needs treating, explain what we are doing, and send you home knowing what happens next."
        primaryAction={{ label: 'Book an appointment', onClick: () => go('contact') }}
        secondaryAction={{ label: 'See all treatments', onClick: () => go('treatments') }}
        media={<MediaPlaceholder ratio="4 / 3" caption="Patient and Dr Sethi in the operatory — natural light, cool-neutral white balance" />}
      />
      <Section tight tone="paper"><TrustRow /></Section>
      <Section>
        <SectionHeading eyebrow="Our treatments" align="center"
          title="Comprehensive dental solutions, not just treatments"
          intro="Start with a consultation and we will tell you plainly what you need, what it costs, and how many visits it takes." />
        <Grid cols={3}>{T.slice(0, 6).map(t => (
          <TreatmentCard key={t.slug} name={t.name} description={t.description} icon={t.icon}
            onClick={() => go('treatment', t.slug)} style={{ cursor: 'pointer' }} />
        ))}</Grid>
        <div style={{ justifySelf: 'center' }}>
          <Button variant="secondary" onClick={() => go('treatments')} iconRight={<Icon name="arrow-right" size={18} />}>All eleven treatments</Button>
        </div>
      </Section>
      <Section tone="paper" tight>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 56, alignItems: 'center' }}>
          <MediaPlaceholder ratio="1 / 1" caption="Dr Yogesh Sethi, portrait — clinic-white background" />
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
            <SectionHeading eyebrow="About the clinic" title="Established 2014 by Dr Yogesh Sethi"
              intro="Shine Dental Care & Implant Centre is one of the leading dental clinics in Delhi. Our commitment to excellence and personalised service has made us a trusted one-stop destination for patients from across the country and the world." />
            <div style={{ display: 'flex', gap: 40 }}>
              <Stat value="2014" label="Practising in New Delhi since" />
              <Stat value="11" label="Treatments under one roof" />
              <Stat value="6" label="Days open each week" />
            </div>
            <Button variant="secondary" onClick={() => go('about')}>Read about the clinic</Button>
          </div>
        </div>
      </Section>
      <Section tight>
        <SectionHeading eyebrow="Patient questions" title="What people ask before their first visit" />
        <div style={{ maxWidth: 860 }}>
          <Accordion items={[
            { question: 'Does a root canal hurt?', answer: 'The tooth is numbed before we start. Most people feel pressure but not pain, and soreness for a day or two afterwards is normal.' },
            { question: 'How long do dental implants take?', answer: 'An implant is a small titanium post that takes the place of a tooth root. We place it, let the bone heal around it, then fit the crown on top. Most people need two visits, about three months apart.' },
            { question: 'Do you see children?', answer: 'Yes. Paediatric appointments are booked in the quieter morning slots, and a parent stays in the room throughout.' },
            { question: 'What does a first consultation cost?', answer: 'Fee to be confirmed by the clinic. It covers the examination and a written treatment plan, and it is adjusted against treatment if you go ahead the same week.' }
          ]} />
        </div>
      </Section>
      <CTABand eyebrow="Ready when you are" title="Book your first consultation"
        intro="Tell us what you would like to be seen for and we will confirm a slot the same day."
        action={{ label: 'Book an appointment', onClick: () => go('contact') }}
        secondary={{ label: 'Call ' + CLINIC.phone }} />
    </div>
  );
}
window.HomeScreen = HomeScreen;
