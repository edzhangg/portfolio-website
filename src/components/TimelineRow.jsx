import './TimelineRow.css';

export default function TimelineRow({ years, org, subtitle, title, subheading, bullets, tags, tagsLabel }) {
  return (
    <div className="timeline-row">
      <div className="timeline-row-meta">
        <div className="timeline-row-years">{years}</div>
        <div className="timeline-row-org">{org}</div>
        {subtitle && <div className="timeline-row-subtitle">{subtitle}</div>}
      </div>
      <div className="timeline-row-content">
        <div className="timeline-row-title">{title}</div>
        {subheading && <div className="timeline-row-subheading">{subheading}</div>}
        {bullets && bullets.length > 0 && (
          <ul className="timeline-row-bullets">
            {bullets.map((bullet) => (
              <li key={bullet}>
                <span className="timeline-row-bullet-marker" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
        {tags && tags.length > 0 && (
          <>
            {tagsLabel && <div className="timeline-row-tags-label">{tagsLabel}</div>}
            <div className="timeline-row-tags">
            {tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
