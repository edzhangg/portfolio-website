import data from '../data/data.json';
import TimelineRow from '../components/TimelineRow';

export default function ExperienceSection() {
  const { experience } = data;

  return (
    <section id="experience" className="section container">
      <div className="section-label">Experience</div>
      <div>
        {experience.map((entry) => (
          <TimelineRow
            key={`${entry.company}-${entry.years}`}
            years={entry.years}
            org={entry.company}
            subtitle={entry.location}
            title={entry.role}
            bullets={entry.bullets}
          />
        ))}
      </div>
    </section>
  );
}
