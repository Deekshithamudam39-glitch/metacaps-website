import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { OPEN_ROLES } from '../data/careers';
import SectionHeader from '../components/SectionHeader';
import CtaBand from '../sections/CtaBand';

const LOCATION_FILTERS = ['All', 'Hyderabad', 'Bengaluru', 'Remote'];

export default function CareersPage({ onOpenDrawer }) {
  const [locationFilter, setLocationFilter] = useState('All');

  useEffect(() => {
    document.title = 'Careers | Meta Caps IT Solutions';
  }, []);

  const filteredRoles = useMemo(() => {
    if (locationFilter === 'All') return OPEN_ROLES;
    return OPEN_ROLES.filter((role) => role.locationFilter === locationFilter);
  }, [locationFilter]);

  return (
    <>
      <section className="page-banner" aria-labelledby="careers-banner-heading">
        <div className="container page-banner__inner">
          <span className="eyebrow" style={{ color: '#60a5fa' }}>
            Join Our Team
          </span>
          <h1 id="careers-banner-heading" className="h1">
            Build Your Career at Meta Caps
          </h1>
          <p className="lead" style={{ color: 'var(--ink-on-dark-secondary)' }}>
            Work on next-gen AI tools, enterprise web platforms, and global client projects from
            Hyderabad, Bengaluru, or remote teams.
          </p>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="roles-heading">
        <div className="container">
          <SectionHeader
            headingId="roles-heading"
            eyebrow="Open Positions"
            title="Current Engineering & Growth Openings"
            lead="Select a role to view required skills and apply directly through our enquiry portal."
          />

          <div className="filter-tabs" role="tablist" aria-label="Filter Roles by Location">
            {LOCATION_FILTERS.map((loc) => (
              <button
                key={loc}
                type="button"
                role="tab"
                aria-selected={locationFilter === loc}
                className={`filter-tab ${locationFilter === loc ? 'filter-tab--active' : ''}`}
                onClick={() => setLocationFilter(loc)}
              >
                {loc === 'All' ? `All Locations (${OPEN_ROLES.length})` : loc}
              </button>
            ))}
          </div>

          <div className="roles-grid">
            {filteredRoles.map((role) => (
              <article key={role.id} className="role-row">
                <div>
                  <div className="role-row__meta">
                    <span className="mono-tag mono-tag--blue">{role.department}</span>
                    <span className="mono-tag">
                      <MapPin size={13} aria-hidden="true" />
                      <span>{role.location}</span>
                    </span>
                  </div>

                  <h3 className="h3">{role.title}</h3>
                  <p className="role-row__summary">{role.summary}</p>

                  <div className="stack-tags">
                    {role.requirements.map((skill) => (
                      <span key={skill} className="mono-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    to={`/contact?role=${encodeURIComponent(role.title)}`}
                    className="btn btn--primary"
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand onOpenDrawer={onOpenDrawer} />
    </>
  );
}
