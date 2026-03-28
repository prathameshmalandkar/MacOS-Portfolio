import { useState, useCallback } from 'react';

export const useWindowManager = (initialWindows) => {
  const [windows, setWindows] = useState(initialWindows);

  const openWindow = useCallback((id) => {
    setWindows(prev => {
      const existing = prev.find(w => w.id === id);
      const maxZ = Math.max(...prev.map(win => win.zIndex));
      if (existing && existing.isOpen) {
        return prev.map(w =>
          w.id === id
            ? { ...w, isMinimized: false, isMaximized: false, zIndex: maxZ + 1 }
            : w
        );
      }
      return prev.map(w =>
        w.id === id
          ? { ...w, isOpen: true, isMinimized: false, isMaximized: false, zIndex: maxZ + 1 }
          : w
      );
    });
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows(prev => prev.map(w =>
      w.id === id
        ? { ...w, isOpen: false, isMinimized: false, isMaximized: false }
        : w
    ));
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows(prev => prev.map(w =>
      w.id === id
        ? { ...w, isMinimized: true, isMaximized: false }
        : w
    ));
  }, []);

  const maximizeWindow = useCallback((id) => {
    setWindows(prev => prev.map(w =>
      w.id === id
        ? { ...w, isMaximized: !w.isMaximized, isMinimized: false }
        : w
    ));
  }, []);

  const bringToFront = useCallback((id) => {
    setWindows(prev => {
      const maxZ = Math.max(...prev.map(w => w.zIndex));
      return prev.map(w =>
        w.id === id ? { ...w, zIndex: maxZ + 1 } : w
      );
    });
  }, []);

  const openWindows = windows.filter(w => w.isOpen && !w.isMinimized);
  const activeWindowId = openWindows.length > 0
    ? openWindows.reduce((max, w) => w.zIndex > max.zIndex ? w : max).id
    : null;

  return {
    windows,
    openWindows,
    activeWindowId,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    bringToFront
  };
};
