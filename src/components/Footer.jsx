
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Phone, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY, buildWhatsAppUrl } from '../data/company';

export default function Footer({ onOpenDrawer }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      {/* Contact CTA */}
      <div className="container site-footer__intro">
        <div>
          <span className="site-footer__intro-label">
            LET'S WORK TOGETHER
          </span>
          <h2>Have a project in mind?</h2>
          <p>
            Let's turn your next big idea into a digital solution.
          </p>
        </div>

        <Link to="/contact" className="site-footer__contact-cta">
          Let's Talk
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Footer columns */}
      <div className="container site-footer__main">

        <div className="site-footer__brand">
          <span className="site-footer__brand-label">
            BUILDING DIGITAL EXCELLENCE
          </span>

          <Link to="/" aria-label="Meta Caps IT Solutions">
            <BrandLogo variant="dark" />
          </Link>

          <p className="site-footer__brand-copy">
            Engineering high-performance software, AI automation systems,
            mobile applications, and scalable cloud platforms across India
            and the United States since 2021.
          </p>
        </div>

        <div>
          <h3 className="site-footer__heading">Company</h3>
          <ul className="site-footer__list">
            <li><Link to="/" className="site-footer__link">Home</Link></li>
            <li><Link to="/about" className="site-footer__link">About Us</Link></li>
            <li><Link to="/services" className="site-footer__link">Services &amp; Stack</Link></li>
            <li><Link to="/careers" className="site-footer__link">Careers</Link></li>
            <li><Link to="/contact" className="site-footer__link">Contact &amp; Offices</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__heading">Core Capabilities</h3>
          <ul className="site-footer__list">
            <li><Link to="/services?pillar=ai-automation" className="site-footer__link">AI &amp; Machine Learning</Link></li>
            <li><Link to="/services?pillar=product-cloud" className="site-footer__link">Web &amp; Mobile Development</Link></li>
            <li><Link to="/services?pillar=product-cloud" className="site-footer__link">Cloud, DevOps &amp; Security</Link></li>
            <li><Link to="/services?pillar=enterprise-growth" className="site-footer__link">E-Commerce &amp; ERP/CRM</Link></li>
            <li><Link to="/services?pillar=enterprise-growth" className="site-footer__link">Digital Marketing &amp; SEO</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__heading">Direct Channels</h3>
          <ul className="site-footer__list">
            <li>
              <a href={COMPANY.telHref} className="site-footer__link">
                <Phone size={15} />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={COMPANY.mailtoHref} className="site-footer__link">
                <Mail size={15} />
                <span>{COMPANY.email}</span>
              </a>
            </li>
            <li>
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="site-footer__link">
                <MessageSquare size={15} />
                <span>WhatsApp Conversation</span>
              </a>
            </li>
            <li>
              <button
                type="button"
                className="site-footer__link"
                onClick={() => onOpenDrawer('enquiry')}
              >
                <span>Open Quick Enquiry Drawer</span>
                <ArrowUpRight size={14} />
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="container site-footer__bottom">
        <span>&copy; {currentYear} {COMPANY.name}. All Rights Reserved.</span>
        <span>Hyderabad &bull; Bengaluru &bull; Washington, D.C. &bull; {COMPANY.domain}</span>
      </div>

    </footer>
  );
}
