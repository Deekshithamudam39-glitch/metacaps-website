import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Cloud, Cpu, Globe, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import heroArchitectureImg from '../assets/hero-architecture.jpg';
import { COMPANY } from '../data/company';
import { SERVICE_PILLARS } from '../data/services';

const STAGE_NODES = [
  { id: 'ai', title: 'AI & Automation', tag: 'CUSTOM AGENTS & ML', icon: Cpu, column: 1, row: 1 },
  { id: 'cloud', title: 'Cloud & DevOps', tag: 'AWS • GCP • AZURE', icon: Cloud, column: 3, row: 1 },
  { id: 'web', title: 'Web & Enterprise', tag: 'SAAS • ERP • COMMERCE', icon: Globe, column: 1, row: 2 },
  { id: 'mobile', title: 'Mobile & Security', tag: 'ANDROID • FLUTTER • QA', icon: ShieldCheck, column: 3, row: 2 }
];

export default function HeroSection({ onOpenDrawer }) {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (userInteracted) return;
    const timer = setInterval(() => {
      setActiveNodeIndex((prev) => (prev + 1) % STAGE_NODES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [userInteracted]);

  const handleSelectNode = (idx) => {
    setUserInteracted(true);
    setActiveNodeIndex(idx);
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img src={heroArchitectureImg} alt="" className="hero__img" />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__inner">
        <div className="hero__layout">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow" style={{ color: '#60a5fa' }}>
              AI-Powered Software &amp; Digital Transformation
            </span>

            <h1 id="hero-heading" className="hero__headline">
              Engineering the Future of{' '}
              <span className="hero__title-accent">Smart Digital Products</span>
            </h1>

            <p className="hero__lead">
              At Meta Caps IT Solutions, we build high-performance websites, AI automation systems,
              mobile apps, and scalable cloud platforms that help ambitious businesses grow faster
              globally.
            </p>

            <div className="hero__ctas">
              <Link to="/contact" className="btn btn--primary btn--lg">
                <span>Start Your Project</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <button
                type="button"
                className="btn btn--outline-light btn--lg"
                onClick={() => onOpenDrawer('whatsapp')}
              >
                <MessageSquare size={17} aria-hidden="true" />
                <span>Quick Enquiry / WhatsApp</span>
              </button>
            </div>

            <a href={COMPANY.telHref} className="hero__phone-inline">
              <Phone size={15} style={{ color: '#60a5fa' }} aria-hidden="true" />
              <span>Toll Free Consultation: {COMPANY.phoneDisplay}</span>
            </a>
          </motion.div>

          <motion.aside
            className="hero-stage"
            aria-label="Meta Caps Engineering Ecosystem"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-stage__header">
              <span className="hero-stage__label">Engineering Architecture Matrix</span>
              <span className="hero-stage__hub-pill">
                <span className="hero__presence-dot" aria-hidden="true" />
                <span>India &amp; USA Hubs</span>
              </span>
            </div>

            <div className="hero-stage__canvas">
              <svg
                className="hero-stage__svg"
                viewBox="0 0 460 190"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="120" y1="45" x2="230" y2="95" className="hero-stage__flow-line" />
                <line x1="340" y1="45" x2="230" y2="95" className="hero-stage__flow-line" />
                <line x1="120" y1="145" x2="230" y2="95" className="hero-stage__flow-line" />
                <line x1="340" y1="145" x2="230" y2="95" className="hero-stage__flow-line" />
              </svg>

              {/* Center logo */}
              <div className="hero-stage__core" aria-hidden="true">
                <span className="hero-stage__ring-outer" />
                <span className="hero-stage__ring" />
                <div className="hero-stage__crest">
                  <img
                    src="/logo.png"
                    alt=""
                    style={{ width: 72, height: 72, borderRadius: '50%' }}
                  />
                </div>
              </div>

              {/* Four service boxes */}
              {STAGE_NODES.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`hero-node ${activeNodeIndex === idx ? 'hero-node--active' : ''}`}
                    style={{ gridColumn: node.column, gridRow: node.row }}
                    onClick={() => handleSelectNode(idx)}
                  >
                    <span className="hero-node__icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span>
                      <span className="hero-node__title" style={{ display: 'block' }}>
                        {node.title}
                      </span>
                      <span className="hero-node__tag" style={{ display: 'block' }}>
                        {node.tag}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </div>
      </div>

      <div className="hero__bottom-bar">
        <div className="container hero__bottom-bar-inner">
          <div className="hero__pillar-links" aria-label="Explore Core Practices">
            {SERVICE_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                to={`/services?pillar=${pillar.id}`}
                className="hero__pillar-pill"
              >
                <span className="hero__pillar-num">{pillar.index}</span>
                <span>{pillar.title}</span>
              </Link>
            ))}
          </div>

          <div className="hero__presence">
            <span className="hero__presence-dot" aria-hidden="true" />
            <span>
              Since {COMPANY.foundedYear} &bull; Hyderabad &bull; Bengaluru &bull; Washington, D.C.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}