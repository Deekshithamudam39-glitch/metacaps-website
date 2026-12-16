import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Calendar, MessageSquare, Sparkles } from 'lucide-react';
import { UPCOMING_PRODUCTS } from '../data/services';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

function ProductPreview({ productId }) {
  if (productId === 'whatsapp-bulk-sms') {
    return (
      <div className="product-preview-frame" aria-hidden="true">
        <div className="preview-chrome">
          <span className="preview-dots">
            <span />
            <span />
            <span />
          </span>
          <span>Campaign Console &bull; Product Preview</span>
        </div>

        <div className="preview-dashboard-grid">
          <div className="preview-sidebar">
            <div className="preview-nav-item preview-nav-item--active">Campaigns</div>
            <div className="preview-nav-item">Templates</div>
            <div className="preview-nav-item">Contacts</div>
            <div className="preview-nav-item">Schedule</div>
          </div>

          <div className="preview-workspace">
            <div className="preview-card">
              <div className="preview-card__title">
                <span>Broadcast Composer</span>
                <span className="mono-tag mono-tag--dark" style={{ fontSize: '0.65rem' }}>
                  Verified API Ready
                </span>
              </div>
              <div className="preview-lines">
                <div className="preview-line" style={{ width: '88%' }} />
                <div className="preview-line" style={{ width: '64%' }} />
              </div>
            </div>

            <div className="preview-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.74rem', color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MessageSquare size={13} color="#60a5fa" />
                Automated Queue &amp; Delivery Logs
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#6ee7b7' }}>
                DEC 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-preview-frame" aria-hidden="true">
      <div className="preview-chrome">
        <span className="preview-dots">
          <span />
          <span />
          <span />
        </span>
        <span>Android App &bull; Mobile UI Preview</span>
      </div>

      <div className="preview-mobile-stage">
        <div className="preview-phone">
          <div className="preview-phone__top">
            <span>Meta Caps News</span>
            <Bell size={13} />
          </div>
          <div className="preview-phone__body">
            <div className="preview-news-item">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  color: '#1a56ff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontWeight: 600
                }}
              >
                <Sparkles size={11} />
                AI SUMMARY &bull; HYPERLOCAL
              </span>
              <div style={{ height: 8, width: '92%', background: '#cbd5e1', borderRadius: 3 }} />
              <div style={{ height: 7, width: '74%', background: '#e2e8f0', borderRadius: 3 }} />
            </div>

            <div className="preview-news-item">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  color: '#475467',
                  fontWeight: 600
                }}
              >
                REGIONAL BRIEF &bull; INSTANT ALERT
              </span>
              <div style={{ height: 8, width: '85%', background: '#cbd5e1', borderRadius: 3 }} />
              <div style={{ height: 7, width: '60%', background: '#e2e8f0', borderRadius: 3 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UpcomingProductsSection() {
  return (
    <section className="section section--white" aria-labelledby="products-heading">
      <div className="container">
        <SectionHeader
          headingId="products-heading"
          eyebrow="Product Roadmap"
          title="Upcoming Meta Caps Software Products"
          lead="In-house SaaS and mobile platforms engineered by our product teams alongside client consulting engagements."
        />

        <div className="products-showcase-list">
          {UPCOMING_PRODUCTS.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.08} className="product-showcase-row">
              <div className="product-showcase-row__copy">
                <div className="product-showcase-row__meta">
                  <span className="mono-tag mono-tag--blue">{product.status}</span>
                  <span className="mono-tag">
                    <Calendar size={13} aria-hidden="true" />
                    <span>{product.launchWindow}</span>
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--ink-muted)'
                  }}
                >
                  {product.category}
                </span>

                <h3 className="h2" style={{ fontSize: 'clamp(1.45rem, 2.2vw, 1.9rem)' }}>
                  {product.name}
                </h3>

                <p className="product-showcase-row__desc">{product.description}</p>

                <Link
                  to={`/contact?subject=${encodeURIComponent(
                    `Early Access: ${product.name}`
                  )}`}
                  className="btn btn--navy"
                >
                  <span>Request Early Access</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <ProductPreview productId={product.id} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
