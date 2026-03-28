import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../../data/projects';

const ProjectsApp = () => {
  return (
    <div className="app-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map(project => (
          <div key={project.id} className="glass-card rounded-card overflow-hidden">
            <div
              className="h-1 w-full"
              style={{ background: project.accent }}
            />
            <div className="p-4">
              <h3 className="font-sans font-semibold text-white">{project.title}</h3>
              <p className="text-white/60 text-sm mt-1 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mt-3">
                {project.tech.map(tech => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="flex gap-3 mt-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-white/40 hover:text-matrix-400 text-xs transition-colors"
                >
                  <Github size={14} />
                  <span>Code</span>
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-white/40 hover:text-matrix-400 text-xs transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Live</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsApp;
