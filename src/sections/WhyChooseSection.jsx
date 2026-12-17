import CardIcon from '../components/CardIcon';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

const STANDARDS = [
  {
    num: '01 / ARCHITECTURE',
    title: 'Clean, Modular Codebases',
    description:
      'Clear code and documented APIs that are easy to maintain and extend.'
  },
  {
    num: '02 / TRANSPARENCY',
    title: 'Weekly Progress Demos',
    description:
      'Agreed milestones and a progress review every week.'
  },
  {
    num: '03 / GLOBAL DELIVERY',
    title: 'India & USA Presence',
    description:
      'Teams in Hyderabad, Bengaluru and Washington, D.C.'
  },
  {
    num: '04 / HARDENING',
    title: 'QA & Security Validation',
    description:
      'Every release is checked for security, speed and mobile display.'
  }
];

export default function WhyChooseSection() {
  return (
    <section className="section section--surface" aria-labelledby="why-choose-heading">
      <div className="container">
        <SectionHeader
          headingId="why-choose-heading"
          eyebrow="Engineering Standards"
          title="Why Businesses Partner With Meta Caps"
          lead="How we plan, build and support every project."
        />

        <div className="standards-grid">
          {STANDARDS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.06} className="standard-block">
              <span className="standard-block__num">{item.num}</span>
              <CardIcon name={['code', 'demos', 'presence', 'security'][idx]} />
              <h3 className="h3">{item.title}</h3>
              <p className="standard-block__desc">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
