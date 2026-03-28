import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { useWindowManager } from '../hooks/useWindowManager';
import TopBar from './TopBar';
import Dock from './Dock';
import Window from './Window';
import Terminal from './Terminal';
import AboutApp from './apps/AboutApp';
import SkillsApp from './apps/SkillsApp';
import ProjectsApp from './apps/ProjectsApp';
import ExperienceApp from './apps/ExperienceApp';
import BlogApp from './apps/BlogApp';
import ContactApp from './apps/ContactApp';

const initialWindows = [
  {
    id: 'about',
    title: '~/about.sh',
    component: AboutApp,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 80, y: 60 },
    defaultSize: { width: 650, height: 450 }
  },
  {
    id: 'skills',
    title: '~/skills.sh',
    component: SkillsApp,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 120, y: 80 },
    defaultSize: { width: 550, height: 420 }
  },
  {
    id: 'projects',
    title: '~/projects.sh',
    component: ProjectsApp,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 160, y: 100 },
    defaultSize: { width: 550, height: 460 }
  },
  {
    id: 'experience',
    title: '~/experience.sh',
    component: ExperienceApp,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 200, y: 80 },
    defaultSize: { width: 520, height: 500 }
  },
  {
    id: 'blog',
    title: '~/blog.sh',
    component: BlogApp,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 140, y: 90 },
    defaultSize: { width: 500, height: 420 }
  },
  {
    id: 'terminal',
    title: '~/terminal.sh',
    component: Terminal,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 100, y: 120 },
    defaultSize: { width: 500, height: 420 }
  },
  {
    id: 'contact',
    title: '~/contact.sh',
    component: ContactApp,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    defaultPosition: { x: 180, y: 100 },
    defaultSize: { width: 700, height: 420 }
  }
];

const Desktop = () => {
  const {
    openWindows,
    activeWindowId,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    bringToFront
  } = useWindowManager(initialWindows);

  return (
    <div className="h-full w-full relative">
      <div className="desktop-bg absolute inset-0" />
      <div className="desktop-particles absolute inset-0 pointer-events-none opacity-60" />

      <TopBar />

      <AnimatePresence>
        <motion.div
          className="absolute left-0 right-0 top-8 bottom-20 z-10 flex items-center justify-center flex-col text-center gap-4 pointer-events-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative' }}
          >
            <div
              className="rounded-full border-2 p-1"
              style={{
                width: 112,
                height: 112,
                borderColor: 'rgba(0, 255, 136, 0.5)',
                boxShadow:
                  '0 0 20px rgba(0,255,136,0.4), 0 0 40px rgba(0,255,136,0.15)',
                animation: 'avatarPulse 3s ease-in-out infinite'
              }}
            >
              <div
                className="h-full w-full rounded-full overflow-hidden border-2"
                style={{
                  background: '#080c12',
                  borderColor: '#1c2733'
                }}
              >
                <img
                  src="https://api.dicebear.com/9.x/adventurer/svg?flip=true&seed=Easton"
                  alt="Prathamesh Malandkar avatar"
                  className="w-24 h-24 rounded-full object-cover"
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl font-extrabold text-white tracking-[-0.03em] leading-[1.1] mt-2"
            style={{ fontFamily: "'Outfit', sans-serif" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Prathamesh Malandkar
          </motion.h1>

          <motion.p
            className="glow-green-sm font-mono font-semibold tracking-[0.05em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Software Engineer
          </motion.p>

          <motion.p
            className="text-white/50 text-sm max-w-md leading-relaxed"
            style={{ fontFamily: "'Outfit', sans-serif", maxWidth: 420 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Full Stack Engineer | Angular &amp; Java Spring Boot 
          </motion.p>

          <motion.a
            href="/Prathamesh_Malandkar_Resume.pdf"
            download
            className="no-underline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full border font-mono text-[0.8rem] font-semibold tracking-[0.08em] transition-all"
              style={{
                borderWidth: 1.5,
                borderColor: 'rgba(0,255,136,0.5)',
                background: 'rgba(0,255,136,0.06)',
                color: '#00ff88'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(0,255,136,0.12)';
                e.currentTarget.style.borderColor = 'rgba(0,255,136,0.8)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,136,0.25)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(0,255,136,0.06)';
                e.currentTarget.style.borderColor = 'rgba(0,255,136,0.5)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateY(0px)';
              }}
            >
              <Download size={14} />
              download resume
            </button>
          </motion.a>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 top-8 bottom-20 overflow-hidden">
        <AnimatePresence>
          {openWindows.map(window => {
            const Component = window.component;
            return (
              <Window
                key={window.id}
                id={window.id}
                title={window.title}
                isMaximized={window.isMaximized}
                isActive={window.id === activeWindowId}
                zIndex={window.zIndex}
                defaultPosition={window.defaultPosition}
                defaultSize={window.defaultSize}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onMaximize={maximizeWindow}
                bringToFront={bringToFront}
              >
                {window.id === 'terminal' ? (
                  <Component onOpenWindow={openWindow} />
                ) : (
                  <Component />
                )}
              </Window>
            );
          })}
        </AnimatePresence>
      </div>

      <Dock onAppClick={openWindow} />
    </div>
  );
};

export default Desktop;
