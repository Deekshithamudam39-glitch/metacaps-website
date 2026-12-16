import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY, buildWhatsAppUrl } from '../data/company';

export default function Footer({ onOpenDrawer }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div>
          <Link to="/" aria-label="Meta Caps IT Solutions">
            <BrandLogo variant="dark" />
          </Link>
          <p className="site-footer__brand-copy">
            Engineering high-performance software, AI automation systems, mobile applications,
            and scalable cloud platforms across India and the United States since 2021.
          </p>
        </div>

        <div>
          <h3 className="site-footer__heading">Company</h3>
          <ul className="site-footer__list">
            <li>
              <Link to="/" className="site-footer__link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="site-footer__link">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="site-footer__link">
                Services &amp; Stack
              </Link>
            </li>
            <li>
              <Link to="/careers" className="site-footer__link">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/contact" className="site-footer__link">
                Contact &amp; Offices
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__heading">Core Capabilities</h3>
          <ul className="site-footer__list">
            <li>
              <Link to="/services?pillar=ai-automation" className="site-footer__link">
                AI &amp; Machine Learning
              </Link>
            </li>
            <li>
              <Link to="/services?pillar=product-cloud" className="site-footer__link">
                Web &amp; Mobile Development
              </Link>
            </li>
            <li>
              <Link to="/services?pillar=product-cloud" className="site-footer__link">
                Cloud, DevOps &amp; Security
              </Link>
            </li>
            <li>
              <Link to="/services?pillar=enterprise-growth" className="site-footer__link">
                E-Commerce &amp; ERP/CRM
              </Link>
            </li>
            <li>
              <Link to="/services?pillar=enterprise-growth" className="site-footer__link">
                Digital Marketing &amp; SEO
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__heading">Direct Channels</h3>
          <ul className="site-footer__list">
            <li>
              <a href={COMPANY.telHref} className="site-footer__link">
                <Phone size={15} aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={COMPANY.mailtoHref} className="site-footer__link">
                <Mail size={15} aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
              >
                <MessageSquare size={15} aria-hidden="true" />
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
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>&copy; {currentYear} {COMPANY.name}. All Rights Reserved.</span>
        <span>Hyderabad &bull; Bengaluru &bull; Washington, D.C. &bull; {COMPANY.domain}</span>
      </div>
    </footer>
  );
}
