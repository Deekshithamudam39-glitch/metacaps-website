import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import cloudAiSystemsImg from '../assets/cloud-ai-systems.jpg';
import { SERVICES, SERVICE_PILLARS } from '../data/services';

export default function PillarsSection() {
  const [openPillarId, setOpenPillarId] = useState(SERVICE_PILLARS[0].id);

  const togglePillar = (id) => {
    setOpenPillarId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section section--surface" aria-labelledby="pillars-heading">
      <div className="container capabilities-split">
        <div className="capabilities-sticky">
          <span className="eyebrow">What We Build</span>
          <h2 id="pillars-heading" className="h2">
            10 Core Practices Across Three Engineering Pillars
          </h2>
          <p className="lead">
            From applied AI and full-stack cloud systems to enterprise ERP/CRM and digital growth,
            every capability is built on clean, modular architecture.
          </p>

          <div className="capabilities-visual">
            <img
              src={cloudAiSystemsImg}
              alt="Precision cloud compute and AI infrastructure architecture"
              loading="lazy"
            />
          </div>

          <div>
            <Link to="/services" className="btn btn--primary">
              <span>Explore Full Service Catalog</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="capabilities-accordion">
          {SERVICE_PILLARS.map((pillar) => {
            const isOpen = openPillarId === pillar.id;
            const pillarServices = SERVICES.filter((s) => s.pillarId === pillar.id);

            return (
              <div
                key={pillar.id}
                className={`capability-row ${isOpen ? 'capability-row--open' : ''}`}
              >
                <button
                  type="button"
                  className="capability-row__trigger"
                  aria-expanded={isOpen}
                  onClick={() => togglePillar(pillar.id)}
                >
                  <span className="capability-row__index">{pillar.index} /</span>

                  <div>
                    <h3 className="h3">{pillar.title}</h3>
                    <p className="capability-row__summary">{pillar.summary}</p>
                  </div>

                  <span className="capability-row__chevron" aria-hidden="true">
                    <ChevronDown size={18} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="capability-row__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="capability-row__panel-inner">
                        <div className="capability-services-subgrid">
                          {pillarServices.map((service) => (
                            <div key={service.id} className="capability-subitem">
                              <div className="capability-subitem__head">
                                <span className="capability-subitem__name">{service.name}</span>
                                <span className="mono-tag">{service.code}</span>
                              </div>
                              <p className="capability-subitem__desc">{service.shortDesc}</p>
                            </div>
                          ))}
                        </div>

                        <div>
                          <Link
                            to={`/services?pillar=${pillar.id}`}
                            className="service-detail-card__cta"
                          >
                            <span>View deliverables &amp; stack for {pillar.title}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
