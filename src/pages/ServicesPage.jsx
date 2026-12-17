import CardIcon from '../components/CardIcon';
import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  ECOMMERCE_PLATFORMS,
  SERVICES,
  SERVICE_PILLARS,
  TECH_STACK_GROUPS
} from '../data/services';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import UpcomingProductsSection from '../sections/UpcomingProductsSection';
import CtaBand from '../sections/CtaBand';

export default function ServicesPage({ onOpenDrawer }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activePillar = searchParams.get('pillar') || 'all';

  useEffect(() => {
    document.title = 'Services & Technology Stack | Meta Caps IT Solutions';
  }, []);

  const filteredServices = useMemo(() => {
    if (activePillar === 'all') return SERVICES;
    return SERVICES.filter((service) => service.pillarId === activePillar);
  }, [activePillar]);

  const handleFilterChange = (pillarId) => {
    if (pillarId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ pillar: pillarId });
    }
  };

  return (
    <>
      <section className="page-banner" aria-labelledby="services-banner-heading">
        <div className="container page-banner__inner">
          <span className="eyebrow" style={{ color: '#60a5fa' }}>
            Capabilities &amp; Solutions
          </span>
          <h1 id="services-banner-heading" className="h1">
            Core IT, AI &amp; Digital Engineering Services
          </h1>
          <p className="lead" style={{ color: 'var(--ink-on-dark-secondary)' }}>
            End-to-end engineering, AI automation, cloud architecture, and digital growth
            capabilities built for modern businesses.
          </p>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="catalog-heading">
        <div className="container">
          <SectionHeader
            headingId="catalog-heading"
            eyebrow="Service Catalog"
            title="10 Specialized Practice Areas"
            lead="Filter by strategic pillar or explore the full suite of software, cloud, security, and growth services."
          />

          <div className="filter-tabs" role="tablist" aria-label="Filter Services by Pillar">
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === 'all'}
              className={`filter-tab ${activePillar === 'all' ? 'filter-tab--active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All Practices ({SERVICES.length})
            </button>

            {SERVICE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={activePillar === pillar.id}
                className={`filter-tab ${
                  activePillar === pillar.id ? 'filter-tab--active' : ''
                }`}
                onClick={() => handleFilterChange(pillar.id)}
              >
                {pillar.title}
              </button>
            ))}
          </div>

          <div className="services-catalog-grid">
            {filteredServices.map((service) => (
              <div key={service.id} className="service-detail-card">
                <div className="service-detail-card__top">
                  <div className="service-detail-card__head">
                    <span className="mono-tag mono-tag--blue">{service.code}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {
                        SERVICE_PILLARS.find((pillar) => pillar.id === service.pillarId)
                          ?.title
                      }
                    </span>
                  </div>

                  <CardIcon name={service.id} />
                  <h3 className="h3">{service.name}</h3>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                    {service.shortDesc}
                  </p>

                  <ul className="service-detail-card__deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item} className="pillar-card__item">
                        <Check size={15} className="pillar-card__check" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-detail-card__footer">
                  <div className="stack-tags">
                    {service.stack.map((tech) => (
                      <span key={tech} className="mono-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/contact?subject=${encodeURIComponent(service.name)}`}
                    className="pillar-card__link"
                    style={{ paddingTop: 0 }}
                  >
                    <span>Discuss Scope</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="stack-heading">
        <div className="container">
          <SectionHeader
            headingId="stack-heading"
            eyebrow="Technology Expertise"
            title="Production Technology Stack"
            lead="Proven frameworks, mobile SDKs, cloud infrastructure, and commerce engines across our engineering practices."
          />

          <div className="tech-stack-grid">
            {TECH_STACK_GROUPS.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 0.06} className="tech-group-card">
                <span className="mono-tag mono-tag--blue" style={{ alignSelf: 'flex-start' }}>
                  0{idx + 1}
                </span>
                <h3 className="h3">{group.category}</h3>
                <ul className="tech-group-card__list">
                  {group.items.map((item) => (
                    <li key={item} className="pillar-card__item">
                      <Check size={14} className="pillar-card__check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="ecommerce-strip" style={{ marginTop: 32 }}>
            <div className="ecommerce-strip__top">
              <div>
                <h3 className="h3">Supported E-Commerce Ecosystems</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  Dedicated storefront architecture across 6 industry-standard platforms.
                </p>
              </div>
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
        </div>
      </section>

      <UpcomingProductsSection />
      <CtaBand onOpenDrawer={onOpenDrawer} />
    </>
  );
}
