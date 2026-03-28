import { experience } from '../../data/experience';

const ExperienceApp = () => {
  return (
    <div className="app-container">
      {experience.map((exp, index) => (
        <div key={exp.id} className="relative">
          {index > 0 && (
            <div className="absolute left-1 top-0 bottom-0 w-0.5 bg-matrix-400/30" />
          )}

          <div className="relative flex gap-6">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-matrix-400" style={{ boxShadow: '0 0 10px rgba(0,255,136,0.3)' }} />
              {index < experience.length - 1 && (
                <div className="absolute left-1/2 top-2 -translate-x-1/2 w-0.5 h-full bg-matrix-400/30" />
              )}
            </div>

            <div className="flex-1 glass-card p-4 ml-6 rounded-card mb-6">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <h3 className="font-semibold text-white">{exp.company}</h3>
                <span className="tech-badge">{exp.duration}</span>
              </div>

              <div className="text-matrix-400 font-mono text-sm mt-1">{exp.role}</div>

              <div className="text-white/40 text-xs mt-1 flex items-center gap-1">
                <span>📍</span>
                <span>{exp.location}</span>
                <span className="mx-1">•</span>
                <span>{exp.type}</span>
              </div>

              <div className="space-y-2 mt-3">
                {exp.points.map((point, idx) => (
                  <div key={idx} className="flex gap-2 text-white/60 text-sm">
                    <span className="text-matrix-400 flex-shrink-0">▸</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceApp;
