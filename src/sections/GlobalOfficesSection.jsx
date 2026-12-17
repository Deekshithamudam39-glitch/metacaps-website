import CardIcon from '../components/CardIcon';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, MapPin } from 'lucide-react';
import { OFFICES } from '../data/company';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

const OFFICE_CODES = {
  hyderabad: 'IN — HYD',
  bengaluru: 'IN — BLR',
  washington: 'US — WAS'
};

export default function GlobalOfficesSection({ surface = 'surface' }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyAddress = async (office) => {
    try {
      await navigator.clipboard.writeText(`${office.city} (${office.role}): ${office.address}`);
      setCopiedId(office.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      className={`section ${surface === 'white' ? 'section--white' : 'section--surface'}`}
      aria-labelledby="global-offices-heading"
    >
      <div className="container">
        <SectionHeader
          headingId="global-offices-heading"
          eyebrow="Global Presence"
          title="Our Global Office Locations"
          lead="Connected engineering headquarters and technology hubs across India and the United States."
        />

        <div className="offices-grid">
          {OFFICES.map((office, idx) => (
            <Reveal key={office.id} delay={idx * 0.06} className="office-card">
              <div className="office-card__head">
                <div className="office-card__head-top">
                  <span className="office-card__code">
                    {OFFICE_CODES[office.id] || 'OFFICE'}
                  </span>
                  <span className="office-card__badge">{office.role}</span>
                </div>
                <h3 className="h3 office-card__city">
                  <MapPin size={17} style={{ color: '#60a5fa', flexShrink: 0 }} aria-hidden="true" />
                  <span>
                    {office.id === 'washington' ? office.city : `${office.city} Office`}
                  </span>
                </h3>
              </div>

              <div className="office-card__body">
                <CardIcon name={office.id} />
                <p className="office-card__address">{office.address}</p>
              </div>

              <div className="office-card__actions">
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopyAddress(office)}
                >
                  {copiedId === office.id ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <Link to="/contact" className="office-card__link">
                  <span>Contact Hub</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
