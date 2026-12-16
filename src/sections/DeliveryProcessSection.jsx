import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DELIVERY_STEPS } from '../data/process';
import SectionHeader from '../components/SectionHeader';

export default function DeliveryProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = DELIVERY_STEPS[activeIndex];
  const progressPercent = ((activeIndex + 1) / DELIVERY_STEPS.length) * 100;

  return (
    <section className="section section--navy" aria-labelledby="delivery-heading">
      <div className="container">
        <SectionHeader
          headingId="delivery-heading"
          eyebrow="Engineering Methodology"
          title="Our 6-Step Delivery Architecture"
          lead="Transparent milestones, clean modular code, and rigorous security validation from initial discovery through post-launch operations."
          action={
            <Link to="/about" className="btn btn--outline-light">
              <span>About Our Company</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />

        <div className="process-layout">
          <div className="process-steps-list" role="tablist" aria-label="Delivery Steps">
            {DELIVERY_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={`process-step-btn ${
                  activeIndex === idx ? 'process-step-btn--active' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="process-step-btn__left">
                  <span className="process-step-btn__num">{item.step}</span>
                  <span className="process-step-btn__title">{item.title}</span>
                </span>
                <span className="process-step-btn__phase">{item.phase}</span>
              </button>
            ))}
          </div>

          <div className="process-detail-panel" role="tabpanel">
            <div className="process-detail-panel__progress" aria-hidden="true">
              <div
                className="process-detail-panel__progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
              >
                <div className="process-detail-panel__meta">
                  <span className="process-detail-panel__step">
                    STEP {currentStep.step} &mdash; {currentStep.phase.toUpperCase()}
                  </span>
                  <span className="mono-tag mono-tag--dark">Meta Caps Standard</span>
                </div>

                <h3 className="h2" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 2rem)' }}>
                  {currentStep.title}
                </h3>

                <p className="process-detail-panel__desc">{currentStep.description}</p>

                <div className="process-detail-panel__output">
                  <span className="process-detail-panel__output-label">Key Deliverable</span>
                  <span className="process-detail-panel__output-value">
                    {currentStep.output}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div style={{ paddingTop: 6 }}>
              <Link to="/contact" className="btn btn--primary">
                <span>Discuss Your Project Scope</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
