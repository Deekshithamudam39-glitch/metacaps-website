import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found | Meta Caps IT Solutions';
  }, []);

  return (
    <section className="section section--surface" aria-labelledby="not-found-heading">
      <div className="container" style={{ maxWidth: 640, textAlign: 'center', paddingBlock: 48 }}>
        <span className="mono-tag mono-tag--blue" style={{ marginBottom: 16 }}>
          HTTP 404
        </span>
        <h1 id="not-found-heading" className="h2" style={{ marginBottom: 12 }}>
          The requested page could not be found
        </h1>
        <p className="lead" style={{ marginBottom: 28 }}>
          The link may have moved during our corporate redesign. Return to the homepage or
          explore our services and contact pages below.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link to="/services" className="btn btn--outline-dark">
            <span>View Services</span>
          </Link>
          <Link to="/contact" className="btn btn--outline-dark">
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
