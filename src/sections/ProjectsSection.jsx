import { useState } from 'react';
import data from '../data/data.json';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import './ProjectsSection.css';

export default function ProjectsSection() {
  const { projects } = data;
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedProject = selectedIndex === null ? null : projects[selectedIndex];

  return (
    <section id="projects" className="section container">
      <div className="section-label">Projects</div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} onClick={() => setSelectedIndex(index)} />
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedIndex(null)} />
    </section>
  );
}
