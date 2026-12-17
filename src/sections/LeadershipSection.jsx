import CardIcon from '../components/CardIcon';
import { MapPin } from 'lucide-react';
import { LEADERSHIP } from '../data/careers';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

export default function LeadershipSection({ variant = 'navy' }) {
  const sectionClass =
    variant === 'tinted' ? 'section section--tinted' : 'section section--navy';

  return (
    <section className={sectionClass} aria-labelledby="leadership-heading">
      <div className="container">
        <SectionHeader
          headingId="leadership-heading"
          eyebrow="Leadership"
          title="Meet Our Core Team"
          lead="Operational, business development, and people leadership guiding delivery across our Indian and international hubs."
        />

        <div className="leadership-grid">
          {LEADERSHIP.map((leader, idx) => (
            <Reveal key={leader.name} delay={idx * 0.06} className="leader-card">
              <div className="leader-card__top">
                <span className="leader-card__code">{leader.code}</span>
                <div className="leader-card__avatar" aria-hidden="true">
                  {leader.initials}
                </div>
              </div>

              <div className="leader-card__body">
                <CardIcon name={['operations', 'marketing', 'people'][idx]} />
                <h3 className="h3">{leader.name}</h3>
                <div className="leader-card__role">{leader.role}</div>
              </div>

              <div className="leader-card__footer">
                <span className="leader-card__loc">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{leader.location}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
