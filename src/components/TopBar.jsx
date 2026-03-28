import { useState, useEffect } from 'react';
import { Wifi, Battery, Power } from 'lucide-react';

const TopBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="glass-topbar fixed top-0 left-0 right-0 h-8 flex items-center justify-between px-4 z-50">
      <div className="font-mono text-matrix-400 text-sm">$ whoami</div>
      <div className="font-mono text-white/70 text-sm">{formatTime(time)}</div>
      <div className="flex items-center gap-3">
        <Wifi size={14} className="text-matrix-400" />
        <Battery size={14} className="text-matrix-400" />
        <Power size={14} className="text-matrix-400" />
      </div>
    </div>
  );
};

export default TopBar;
