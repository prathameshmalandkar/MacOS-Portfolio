const AboutApp = () => {
  return (
    <div className="app-container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-matrix-400 to-cyber-400 flex items-center justify-center text-black font-bold text-2xl mx-auto">
            PM
          </div>
          <div className="text-center">
            <h1 className="font-display font-bold text-white text-xl">Prathamesh Malandkar</h1>
            <div className="tech-badge mt-2 inline-block">Software Engineer</div>
            <div className="text-matrix-400 font-mono text-sm mt-2">@ Tata Consultancy Services</div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <p className="text-white/70 font-sans text-sm leading-relaxed">
          Full-Stack Engineer with 1.5 years of experience developing scalable, high-performance applications using Angular, TypeScript, and NgRx. Currently working on TCS’s product, TCS DigiBOLT™, enhancing front-end performance and delivering responsive, user-friendly interfaces. Skilled in component-based architecture and API integration with SpringBoot. Passionate about building clean, maintainable code and creating intuitive user experiences that align with business goals.
          </p>

          <div className="grid grid-cols-4 gap-3 mt-6">
            <div className="glass-card p-3 rounded-card text-center">
              <div className="text-2xl mb-1">🗓</div>
              <div className="text-matrix-400 font-bold text-lg">2</div>
              <div className="text-white/40 text-xs">Years Exp</div>
            </div>
            <div className="glass-card p-3 rounded-card text-center">
              <div className="text-2xl mb-1">🚀</div>
              <div className="text-matrix-400 font-bold text-lg">10+</div>
              <div className="text-white/40 text-xs">Projects</div>
            </div>
            <div className="glass-card p-3 rounded-card text-center">
              <div className="text-2xl mb-1">🏢</div>
              <div className="text-matrix-400 font-bold text-lg">TCS</div>
              <div className="text-white/40 text-xs">Current</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {['Angular', 'React','Java', 'Spring Boot', 'MySQL', 'Git', 'REST APIs'].map(tech => (
              <span key={tech} className="tech-badge">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutApp;
