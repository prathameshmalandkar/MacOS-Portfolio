import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BootScreen from './components/BootScreen';
import Desktop from './components/Desktop';

function App() {
  const [showBoot, setShowBoot] = useState(true);

  return (
    <div className="h-screen w-screen overflow-hidden bg-noir-950">
      <AnimatePresence mode="wait">
        {showBoot ? (
          <motion.div
            key="boot"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <BootScreen onComplete={() => setShowBoot(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="desktop"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25
            }}
            className="h-full w-full"
          >
            <Desktop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
