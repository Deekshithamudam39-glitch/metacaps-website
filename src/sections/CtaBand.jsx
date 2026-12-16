import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';

export default function CtaBand({ onOpenDrawer }) {
  return (
    <section className="cta-band" aria-labelledby="cta-band-heading">
      <div className="container cta-band__box">
        <div className="cta-band__copy">
          <span className="eyebrow" style={{ color: '#60a5fa' }}>
            Initiate Consultation
          </span>
          <h2 id="cta-band-heading" className="h2">
            Ready to Architect Your Next Platform?
          </h2>
          <p className="lead" style={{ color: 'var(--ink-on-dark-secondary)' }}>
            Speak directly with our Hyderabad, Bengaluru, or Washington, D.C. teams for
            architecture planning, timelines, and project scoping.
          </p>
        </div>

        <div className="cta-band__actions">
          <Link to="/contact" className="btn btn--primary btn--lg">
            <span>Start Your Project</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="btn btn--whatsapp btn--lg"
            onClick={() => onOpenDrawer('whatsapp')}
          >
            <MessageSquare size={17} aria-hidden="true" />
            <span>WhatsApp Consultation</span>
          </button>

          <a href={COMPANY.telHref} className="btn btn--outline-light btn--lg">
            <Phone size={16} aria-hidden="true" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
