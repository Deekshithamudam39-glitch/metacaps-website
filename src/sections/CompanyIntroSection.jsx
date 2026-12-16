import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import studioWorkspaceImg from '../assets/studio-workspace.jpg';
import { COMPANY, VERIFIED_METRICS } from '../data/company';
import Reveal from '../components/Reveal';

export default function CompanyIntroSection() {
  return (
    <section className="section section--white" aria-labelledby="company-intro-heading">
      <div className="container company-intro-grid">
        <Reveal>
          <div className="editorial-frame">
            <img
              src={studioWorkspaceImg}
              alt="Modern software engineering studio environment representing Meta Caps IT Solutions delivery centers"
              className="editorial-frame__img"
              loading="lazy"
            />
            <div className="editorial-frame__caption">
              <span>EST. {COMPANY.foundedYear}</span>
              <span>INDIA HQ &bull; BENGALURU &bull; WASHINGTON, D.C.</span>
            </div>
          </div>
        </Reveal>

        <div className="company-intro__body">
          <span className="eyebrow">Who We Are</span>

          <h2 id="company-intro-heading" className="h2">
            Reliable Engineering Across India and the United States
          </h2>

          <p className="lead">{COMPANY.overview}</p>

          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem', lineHeight: 1.68 }}>
            {COMPANY.mission}
          </p>

          <div className="metrics-ledger" aria-label="Verified Company Metrics">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label} className="ledger-cell">
                <span className="ledger-cell__value">{metric.value}</span>
                <span className="ledger-cell__label">{metric.label}</span>
                <span className="ledger-cell__detail">{metric.detail}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
            <Link to="/about" className="btn btn--navy">
              <span>About Meta Caps</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn--outline-dark">
              <span>Explore Capabilities</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
