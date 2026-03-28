import { motion } from 'framer-motion';
import { useState } from 'react';

const dockApps = [
  { id: 'about', icon: '👤', label: 'About' },
  { id: 'skills', icon: '⚡', label: 'Skills' },
  { id: 'projects', icon: '🚀', label: 'Projects' },
  { id: 'experience', icon: '💼', label: 'Experience' },
  { id: 'blog', icon: '📝', label: 'Blog' },
  { id: 'terminal', icon: '💻', label: 'Terminal' },
  { id: 'contact', icon: '📬', label: 'Contact' },
];

const Dock = ({ onAppClick }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleClick = (id) => {
    onAppClick(id);
  };

  const getScale = (index) => {
    if (hoveredIndex === null) return 1;

    const distance = Math.abs(hoveredIndex - index);

    if (distance === 0) return 1.5;
    if (distance === 1) return 1.25;
    return 1;
  };

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 mb-4 z-50">
      <div className="glass-dock px-6 py-3 rounded-2xl flex items-end gap-3">
        {dockApps.map((app, index) => (
          <motion.div
            key={app.id}
            className="relative flex flex-col items-center cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            animate={{
              scale: getScale(index),
            }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 25
            }}
            onClick={() => handleClick(app.id)}
            whileTap={{
              scale: [1, 1.2, 0.9, 1],
              transition: {
                duration: 0.3,
                times: [0, 0.33, 0.66, 1]
              }
            }}
          >
            <div className="w-12 h-12 flex items-center justify-center text-3xl icon-glow select-none">
              {app.icon}
            </div>
            {hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-8 bg-noir-800 text-white/90 text-xs px-2 py-1 rounded font-mono whitespace-nowrap"
              >
                {app.label}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dock;
