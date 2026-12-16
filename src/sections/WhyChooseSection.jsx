import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

const STANDARDS = [
  {
    num: '01 / ARCHITECTURE',
    title: 'Clean, Modular Codebases',
    description:
      'Every web, mobile, and AI platform is engineered with maintainable component boundaries and documented APIs designed for scale.'
  },
  {
    num: '02 / TRANSPARENCY',
    title: 'Weekly Progress Demos',
    description:
      'Clear engineering milestones before coding starts, paired with structured agile sprints and transparent weekly stakeholder reviews.'
  },
  {
    num: '03 / GLOBAL DELIVERY',
    title: 'India & USA Presence',
    description:
      'Coordinated engineering and operations teams across Hyderabad, Bengaluru, and Washington, D.C. supporting regional and global clients.'
  },
  {
    num: '04 / HARDENING',
    title: 'QA & Security Validation',
    description:
      'Dedicated cross-device responsiveness, Core Web Vitals speed tuning, and application security checks before production release.'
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
          lead="Built around architectural discipline, predictable timelines, and long-term operational support."
        />

        <div className="standards-grid">
          {STANDARDS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.06} className="standard-block">
              <span className="standard-block__num">{item.num}</span>
              <h3 className="h3">{item.title}</h3>
              <p className="standard-block__desc">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
