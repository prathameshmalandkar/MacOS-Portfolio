import { motion } from 'framer-motion';
import { skills } from '../../data/skills';
import { useEffect, useState } from 'react';

const SkillsApp = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="app-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((category, categoryIndex) => (
          <div key={category.category} className="glass-card p-4 rounded-card">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{category.icon}</span>
              <h2 className="font-semibold text-white">{category.category}</h2>
            </div>

            <div className="space-y-3">
              {category.items.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={animate ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: (categoryIndex * category.items.length + skillIndex) * 0.1,
                    duration: 0.3
                  }}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-white/70">{skill.name}</span>
                    <span className="text-xs text-matrix-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <motion.div
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      animate={animate ? { width: `${skill.level}%` } : {}}
                      transition={{
                        delay: (categoryIndex * category.items.length + skillIndex) * 0.1 + 0.2,
                        duration: 1,
                        ease: [0.4, 0, 0.2, 1]
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsApp;
