import Reveal from './Reveal';

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  action = null,
  headingId,
  as: HeadingTag = 'h2'
}) {
  return (
    <div className={`section-header ${action ? 'section-header--split' : ''}`}>
      <Reveal className="section-header__copy">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <HeadingTag id={headingId} className="h2">
          {title}
        </HeadingTag>
        {lead && <p className="lead">{lead}</p>}
      </Reveal>
      {action && <div className="section-header__action">{action}</div>}
    </div>
  );
}
