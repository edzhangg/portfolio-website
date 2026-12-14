import data from '../data/data.json';
import './AboutSection.css';

export default function AboutSection() {
  const { about } = data;

  return (
    <section id="about" className="section container">
      <div className="section-label">About me</div>
      <div className="about-body">
        {about.bio.map((paragraph) => (
          <p key={paragraph} className="about-paragraph">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
