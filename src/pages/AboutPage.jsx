import { useEffect } from 'react';
import studioWorkspaceImg from '../assets/studio-workspace.jpg';
import { COMPANY } from '../data/company';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import DeliveryProcessSection from '../sections/DeliveryProcessSection';
import LeadershipSection from '../sections/LeadershipSection';
import GlobalOfficesSection from '../sections/GlobalOfficesSection';
import CtaBand from '../sections/CtaBand';

export default function AboutPage({ onOpenDrawer }) {
  useEffect(() => {
    document.title = 'About Us | Meta Caps IT Solutions';
  }, []);

  return (
    <>
      <section className="page-banner" aria-labelledby="about-banner-heading">
        <div className="container page-banner__inner">
          <span className="eyebrow" style={{ color: '#60a5fa' }}>
            Who We Are
          </span>
          <h1 id="about-banner-heading" className="h1">
            About Meta Caps IT Solutions
          </h1>
          <p className="lead" style={{ color: 'var(--ink-on-dark-secondary)' }}>
            {COMPANY.overview}
          </p>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="studio-overview-heading">
        <div className="container company-intro-grid">
          <Reveal>
            <div className="editorial-frame">
              <img
                src={studioWorkspaceImg}
                alt="Meta Caps IT Solutions software engineering studio environment"
                className="editorial-frame__img"
                loading="lazy"
              />
              <div className="editorial-frame__caption">
                <span>FOUNDED {COMPANY.foundedYear}</span>
                <span>100+ PROJECTS DELIVERED</span>
              </div>
            </div>
          </Reveal>

          <div className="company-intro__body">
            <span className="eyebrow">Our Foundation</span>
            <h2 id="studio-overview-heading" className="h2">
              Built by Core Engineers for Global Scale
            </h2>
            <p className="lead">{COMPANY.overview}</p>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
              Across custom software, AI automation, mobile engineering, and digital growth, our
              teams unite clean architecture with transparent milestone execution.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="vm-heading">
        <div className="container">
          <SectionHeader
            headingId="vm-heading"
            eyebrow="Purpose & Direction"
            title="Our Vision & Mission"
            lead="Engineering dependable software products and digital platforms grounded in clean architecture and measurable business ROI."
          />

          <div className="vision-mission-grid">
            <Reveal className="vm-card">
              <span className="mono-tag mono-tag--blue" style={{ alignSelf: 'flex-start' }}>
                01 / Vision
              </span>
              <h3 className="h3">Empowering Category-Leading Digital Businesses</h3>
              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{COMPANY.vision}</p>
            </Reveal>

            <Reveal delay={0.07} className="vm-card">
              <span className="mono-tag mono-tag--blue" style={{ alignSelf: 'flex-start' }}>
                02 / Mission
              </span>
              <h3 className="h3">Clean Architecture &amp; Measurable ROI</h3>
              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{COMPANY.mission}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <DeliveryProcessSection />
      <LeadershipSection variant="tinted" />
      <GlobalOfficesSection surface="white" />
      <CtaBand onOpenDrawer={onOpenDrawer} />
    </>
  );
}
