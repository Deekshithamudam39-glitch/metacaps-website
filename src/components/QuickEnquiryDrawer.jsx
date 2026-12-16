import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Mail, MessageSquare, Phone, Send, X } from 'lucide-react';
import ContactForm from './ContactForm';
import { COMPANY, buildWhatsAppUrl } from '../data/company';

const WHATSAPP_TOPICS = [
  {
    label: 'Web / Software Project',
    message:
      'Hello Meta Caps IT Solutions, I would like to discuss a custom website or web application project.'
  },
  {
    label: 'AI & Automation',
    message:
      'Hello Meta Caps IT Solutions, I am interested in AI automation and intelligent workflow solutions.'
  },
  {
    label: 'Mobile App (Android / iOS)',
    message:
      'Hello Meta Caps IT Solutions, I would like to discuss building a mobile application.'
  },
  {
    label: 'Digital Marketing & SEO',
    message:
      'Hello Meta Caps IT Solutions, I would like to discuss SEO, digital marketing, and lead generation.'
  },
  {
    label: 'Upcoming Products',
    message:
      'Hello Meta Caps IT Solutions, I would like early information on your upcoming products (WhatsApp Bulk SMS / Android News App).'
  }
];

export default function QuickEnquiryDrawer({ isOpen, initialTab = 'whatsapp', onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedTopic, setSelectedTopic] = useState(WHATSAPP_TOPICS[0].label);
  const [whatsappMessage, setWhatsappMessage] = useState(WHATSAPP_TOPICS[0].message);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelectTopic = (topic) => {
    setSelectedTopic(topic.label);
    setWhatsappMessage(topic.message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="enquiry-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-enquiry-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="enquiry-drawer__header">
              <div>
                <span className="eyebrow" style={{ color: '#93c5fd', marginBottom: 4 }}>
                  Direct Consultation
                </span>
                <h2 id="quick-enquiry-drawer-title" className="h3">
                  Quick Enquiry &amp; WhatsApp
                </h2>
              </div>

              <button
                type="button"
                className="enquiry-drawer__close"
                onClick={onClose}
                aria-label="Close Quick Enquiry drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="enquiry-drawer__tabs" role="tablist" aria-label="Contact Method">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'whatsapp'}
                className={`enquiry-drawer__tab ${
                  activeTab === 'whatsapp' ? 'enquiry-drawer__tab--active' : ''
                }`}
                onClick={() => setActiveTab('whatsapp')}
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>WhatsApp Direct</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'enquiry'}
                className={`enquiry-drawer__tab ${
                  activeTab === 'enquiry' ? 'enquiry-drawer__tab--active' : ''
                }`}
                onClick={() => setActiveTab('enquiry')}
              >
                <Send size={15} aria-hidden="true" />
                <span>Project Enquiry Form</span>
              </button>
            </div>

            <div className="enquiry-drawer__body">
              {activeTab === 'whatsapp' ? (
                <div className="form-grid">
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                    Choose a topic or customize your message below to open a direct WhatsApp
                    conversation with our team at <strong>{COMPANY.phoneDisplay}</strong>.
                  </p>

                  <div className="field">
                    <span className="field__label">Select Discussion Topic</span>
                    <div className="whatsapp-topics">
                      {WHATSAPP_TOPICS.map((topic) => (
                        <button
                          key={topic.label}
                          type="button"
                          className={`whatsapp-topic-btn ${
                            selectedTopic === topic.label ? 'whatsapp-topic-btn--active' : ''
                          }`}
                          onClick={() => handleSelectTopic(topic)}
                        >
                          {topic.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <label className="field__label" htmlFor="drawer-whatsapp-msg">
                      Your WhatsApp Message
                    </label>
                    <textarea
                      id="drawer-whatsapp-msg"
                      rows={4}
                      className="field__textarea"
                      value={whatsappMessage}
                      onChange={(event) => setWhatsappMessage(event.target.value)}
                    />
                  </div>

                  <a
                    href={buildWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp btn--lg"
                  >
                    <MessageSquare size={17} aria-hidden="true" />
                    <span>Open WhatsApp Conversation</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>

                  <div
                    style={{
                      paddingTop: 14,
                      borderTop: '1px solid var(--border-light)',
                      display: 'grid',
                      gap: 10
                    }}
                  >
                    <span className="field__label">Prefer phone or email?</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <a href={COMPANY.telHref} className="btn btn--outline-dark btn--sm">
                        <Phone size={14} aria-hidden="true" />
                        <span>Call {COMPANY.phoneDisplay}</span>
                      </a>
                      <a href={COMPANY.mailtoHref} className="btn btn--outline-dark btn--sm">
                        <Mail size={14} aria-hidden="true" />
                        <span>{COMPANY.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--ink-secondary)',
                      marginBottom: 16
                    }}
                  >
                    Submit your project brief directly to our engineering &amp; solutions desk.
                  </p>
                  <ContactForm compact />
                </div>
              )}
            </div>

            <div className="enquiry-drawer__footer">
              <span>Hyderabad &bull; Bengaluru &bull; Washington, D.C.</span>
              <a href={COMPANY.telHref} style={{ color: 'var(--blue-600)', fontWeight: 600 }}>
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
