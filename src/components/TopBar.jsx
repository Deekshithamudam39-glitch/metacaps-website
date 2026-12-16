import { Mail, MessageSquare, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';

export default function TopBar() {
  return (
    <div className="top-utility-bar">
      <div className="container top-utility-bar__inner">
        <div className="top-utility-bar__group">
          <a href={COMPANY.telHref} className="top-utility-bar__link">
            <Phone size={13} aria-hidden="true" />
            <span>Toll Free: {COMPANY.phoneDisplay}</span>
          </a>
          <a href={COMPANY.mailtoHref} className="top-utility-bar__link">
            <Mail size={13} aria-hidden="true" />
            <span>{COMPANY.email}</span>
          </a>
        </div>

        <div className="top-utility-bar__group">
          <span className="top-utility-bar__hubs">
            Hyderabad &bull; Bengaluru &bull; Washington, D.C.
          </span>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="top-utility-bar__link"
          >
            <MessageSquare size={13} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
