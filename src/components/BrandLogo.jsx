import { COMPANY } from '../data/company';

export default function BrandLogo({ variant = 'light' }) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className={`brand-logo ${isDarkSurface ? 'brand-logo--dark' : ''}`}>
      <img
        className="brand-logo__mark"
        src="/logo.png"
        alt=""
        style={{ height: '56px', width: '56px', borderRadius: '50%' }}
      />

      <span className="brand-logo__text">
        <span className="brand-logo__name">{COMPANY.shortName}</span>
        <span className="brand-logo__sub">{COMPANY.tagline}</span>
      </span>
    </span>
  );
}