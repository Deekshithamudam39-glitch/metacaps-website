import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Mail, MessageSquare, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import ContactForm from '../components/ContactForm';
import GlobalOfficesSection from '../sections/GlobalOfficesSection';

export default function ContactPage() {
  const [searchParams] = useSearchParams();

  const roleParam = searchParams.get('role');
  const subjectParam = searchParams.get('subject');

  const initialSubject = roleParam
    ? `Career Application: ${roleParam}`
    : subjectParam || '';

  const initialMessage = roleParam
    ? `I am applying for the ${roleParam} position at Meta Caps IT Solutions. Please find my background and contact details below:`
    : subjectParam
      ? `I would like to enquire about ${subjectParam}.`
      : '';

  useEffect(() => {
    document.title = 'Contact Us | Meta Caps IT Solutions';
  }, []);

  return (
    <>
      <section className="page-banner" aria-labelledby="contact-banner-heading">
        <div className="container page-banner__inner">
          <span className="eyebrow" style={{ color: '#60a5fa' }}>
            Get In Touch
          </span>
          <h1 id="contact-banner-heading" className="h1">
            Let&apos;s Build the Future Together
          </h1>
          <p className="lead" style={{ color: 'var(--ink-on-dark-secondary)' }}>
            Share your technical requirements, request a project proposal, or connect directly with
            our offices in Hyderabad, Bengaluru, and Washington, D.C.
          </p>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="contact-form-heading">
        <div className="container contact-layout">
          <div className="form-card">
            <h2 id="contact-form-heading" className="h2" style={{ marginBottom: 8 }}>
              {roleParam ? `Apply: ${roleParam}` : 'Project & Solutions Enquiry'}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', marginBottom: 24, fontSize: '0.95rem' }}>
              Complete the form below and our team will respond directly via email or phone.
            </p>

            <ContactForm
              initialSubject={initialSubject}
              initialMessage={initialMessage}
            />
          </div>

          <aside className="contact-sidebar" aria-label="Direct Contact Channels">
            <div className="channel-card">
              <span className="mono-tag mono-tag--blue" style={{ alignSelf: 'flex-start' }}>
                Toll-Free Support
              </span>
              <h3 className="h3">Phone Consultation</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Speak directly with our solutions desk for immediate project inquiries.
              </p>
              <a href={COMPANY.telHref} className="channel-card__link">
                <Phone size={17} aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>

            <div className="channel-card">
              <span className="mono-tag mono-tag--blue" style={{ alignSelf: 'flex-start' }}>
                Official Mail ID
              </span>
              <h3 className="h3">Email Our Engineering Desk</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Send RFPs, technical specifications, or career profiles directly.
              </p>
              <a href={COMPANY.mailtoHref} className="channel-card__link">
                <Mail size={17} aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
            </div>

            <div className="channel-card">
              <span className="mono-tag" style={{ alignSelf: 'flex-start' }}>
                Instant Messaging
              </span>
              <h3 className="h3">Direct WhatsApp Conversation</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Start a live WhatsApp chat with our business team on {COMPANY.phoneDisplay}.
              </p>
              <a
                href={buildWhatsAppUrl(
                  roleParam
                    ? `Hello Meta Caps IT Solutions, I am reaching out regarding the ${roleParam} role.`
                    : undefined
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
                style={{ alignSelf: 'flex-start', marginTop: 4 }}
              >
                <MessageSquare size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <GlobalOfficesSection surface="white" />
    </>
  );
}
