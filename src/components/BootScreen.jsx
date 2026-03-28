import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BootScreen = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  const bootLines = [
    "$ Initializing system...",
    "$ Loading developer profile...",
    "$ Starting services...",
    "✓ Ready."
  ];

  useEffect(() => {
    if (currentLine >= bootLines.length) {
      setTimeout(() => {
        onComplete();
      }, 800);
      return;
    }

    const line = bootLines[currentLine];

    if (currentChar < line.length) {
      const timer = setTimeout(() => {
        setLines(prev => {
          const newLines = [...prev];
          if (!newLines[currentLine]) {
            newLines[currentLine] = '';
          }
          newLines[currentLine] += line[currentChar];
          return newLines;
        });
        setCurrentChar(prev => prev + 1);
      }, 40);

      return () => clearTimeout(timer);
    } else {
      setTimeout(() => {
        setCurrentLine(prev => prev + 1);
        setCurrentChar(0);
      }, 200);
    }
  }, [currentLine, currentChar, onComplete]);

  return (
    <div className="fixed inset-0 bg-noir-950 flex items-center justify-center z-50">
      <div className="font-mono text-matrix-400 text-sm space-y-2">
        {lines.map((line, index) => (
          <div key={index} className={index === bootLines.length - 1 ? "glow-green font-bold" : ""}>
            {line}
            {index === currentLine && showCursor && (
              <span className="inline-block w-2 h-3.5 bg-matrix-400 ml-1 animate-blink" style={{ boxShadow: '0 0 6px rgba(0,255,136,0.8)' }}>█</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BootScreen;
