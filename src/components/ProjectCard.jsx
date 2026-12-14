import ImageSlot from './ImageSlot';
import './ProjectCard.css';

export default function ProjectCard({ project, onClick }) {
  return (
    <button type="button" className="project-card" onClick={onClick}>
      <div className="project-card-image">
        <ImageSlot src={project.image} alt={project.title} label={project.title} />
      </div>
      <div className="project-card-body">
        <div className="project-card-head">
          <h3 className="project-card-title">{project.title}</h3>
          <span className="project-card-arrow">→</span>
        </div>
        <p className="project-card-tagline">{project.tagline}</p>
        <div className="project-card-tags">
          {project.tools.map((tool) => (
            <span key={tool} className="tag-pill">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
