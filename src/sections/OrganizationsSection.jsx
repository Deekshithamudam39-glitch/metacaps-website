import { ORGANIZATIONS } from '../data/company';
import { ECOMMERCE_PLATFORMS } from '../data/services';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

export default function OrganizationsSection() {
  return (
    <section className="section section--surface" aria-labelledby="organizations-heading">
      <div className="container">
        <SectionHeader
          headingId="organizations-heading"
          eyebrow="Enterprise Relationships"
          title="Organizations We've Worked With"
          lead="Supporting enterprise technology and digital delivery teams across India and international markets."
        />

        <Reveal>
          <div className="organizations-ledger">
            {ORGANIZATIONS.map((org, idx) => (
              <div key={org.name} className="org-row">
                <span className="org-row__num">0{idx + 1}</span>
                <span className="org-row__name">
           {org.logo ? (
            <img src={org.logo} alt={org.name} className="org-row__logo" />
                 ) : (
            org.name
            )}
             </span>
                <span className="org-row__descriptor">{org.descriptor}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="ecommerce-strip">
            <div className="ecommerce-strip__top">
              <div>
                <h3 className="h3">E-Commerce Platform Expertise</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  Production engineering across major commercial storefront ecosystems.
                </p>
              </div>
              <span className="mono-tag mono-tag--blue">6 Supported Platforms</span>
            </div>

            <div className="ecommerce-platforms-grid">
              {ECOMMERCE_PLATFORMS.map((platform) => (
                <div key={platform.name} className="platform-chip">
                  <span className="platform-chip__name">{platform.name}</span>
                  <span className="platform-chip__scope">{platform.scope}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
