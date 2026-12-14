import data from '../data/data.json';
import TimelineRow from '../components/TimelineRow';

export default function EducationSection() {
  const { education } = data;

  return (
    <section id="education" className="section container">
      <div className="section-label">Education</div>
      <div>
        {education.map((entry) => (
          <TimelineRow
            key={entry.school}
            years={entry.years}
            org={entry.school}
            title={entry.degree}
            subheading={entry.concentration}
            bullets={entry.awards}
            tags={entry.coursework}
            tagsLabel="Coursework"
          />
        ))}
      </div>
    </section>
  );
}
