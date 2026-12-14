import { useEffect } from 'react';
import ImageSlot from './ImageSlot';
import { CloseIcon, ArrowRightIcon } from './icons';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={onClose}>
          <CloseIcon width={18} height={18} />
        </button>

        <div className="modal-scroll">
          <div className="modal-image">
            <ImageSlot src={project.image} alt={project.title} label={project.title} />
          </div>

          <div className="modal-body">
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-tagline">{project.tagline}</p>

            <ul className="modal-bullets">
              {project.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="modal-bullet-marker">↳</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="modal-tags">
              {project.tools.map((tool) => (
                <span key={tool} className="tag-pill">
                  {tool}
                </span>
              ))}
            </div>

            <a className="modal-github" href={project.githubUrl} target="_blank" rel="noreferrer">
              View on GitHub <ArrowRightIcon width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
