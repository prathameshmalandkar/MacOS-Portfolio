import { useState, useRef, useEffect } from 'react';

const Terminal = ({ onOpenWindow }) => {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    setHistory(prev => [...prev, { type: 'input', content: cmd }]);

    if (!trimmedCmd) {
      return;
    }

    let output = '';

    switch (trimmedCmd) {
      case 'help':
        output = (
          <div className="space-y-1">
            <div className="text-matrix-400 font-bold mb-2">Available Commands:</div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-1">
              <div><span className="text-matrix-400">help</span><span className="text-white/40"> - Show this message</span></div>
              <div><span className="text-matrix-400">whoami</span><span className="text-white/40"> - Display user info</span></div>
              <div><span className="text-matrix-400">about</span><span className="text-white/40"> - Open about.sh</span></div>
              <div><span className="text-matrix-400">skills</span><span className="text-white/40"> - Open skills.sh</span></div>
              <div><span className="text-matrix-400">projects</span><span className="text-white/40"> - Open projects.sh</span></div>
              <div><span className="text-matrix-400">experience</span><span className="text-white/40"> - Open experience.sh</span></div>
              <div><span className="text-matrix-400">blog</span><span className="text-white/40"> - Open blog.sh</span></div>
              <div><span className="text-matrix-400">contact</span><span className="text-white/40"> - Open contact.sh</span></div>
              <div><span className="text-matrix-400">clear</span><span className="text-white/40"> - Clear terminal</span></div>
              <div><span className="text-matrix-400">ls</span><span className="text-white/40"> - List files</span></div>
              <div><span className="text-matrix-400">date</span><span className="text-white/40"> - Show current date</span></div>
              <div><span className="text-matrix-400">neofetch</span><span className="text-white/40"> - System information</span></div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        output = 'Prathamesh Malandkar — Software Engineer @ TCS';
        break;

      case 'about':
        output = 'Opening about.sh...';
        setTimeout(() => onOpenWindow('about'), 300);
        break;

      case 'skills':
        output = 'Opening skills.sh...';
        setTimeout(() => onOpenWindow('skills'), 300);
        break;

      case 'projects':
        output = 'Opening projects.sh...';
        setTimeout(() => onOpenWindow('projects'), 300);
        break;

      case 'experience':
        output = 'Opening experience.sh...';
        setTimeout(() => onOpenWindow('experience'), 300);
        break;

      case 'blog':
        output = 'Opening blog.sh...';
        setTimeout(() => onOpenWindow('blog'), 300);
        break;

      case 'contact':
        output = 'Opening contact.sh...';
        setTimeout(() => onOpenWindow('contact'), 300);
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'ls':
        output = 'about.sh  skills.sh  projects.sh  experience.sh  blog.sh  contact.sh';
        break;

      case 'date':
        output = new Date().toString();
        break;

      case 'neofetch':
        output = (
          <pre className="text-matrix-400 leading-relaxed">
{`  ██████╗ ███╗   ███╗
  ██╔══██╗████╗ ████║     Name    : Prathamesh Malandkar
  ██████╔╝██╔████╔██║     Role    : Software Engineer
  ██╔═══╝ ██║╚██╔╝██║     Company : Tata Consultancy Services
  ██║     ██║ ╚═╝ ██║     Exp     : 2 Years
  ╚═╝     ╚═╝     ╚═╝     Stack   : Java · Spring Boot · React · Angular
                           OS      : PortfolioOS v1.0
                           Shell   : PM-Shell 1.0.0
                           Uptime  : Always On ∞`}
          </pre>
        );
        break;

      default:
        output = <span className="text-red-400">command not found: {cmd}. Type 'help' for available commands.</span>;
    }

    setHistory(prev => [...prev, { type: 'output', content: output }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setCommandHistory(prev => [...prev, input]);
      setHistoryIndex(-1);
      executeCommand(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div
      style={{
        background: '#000a04',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
      className="terminal-window"
    >
      <div ref={outputRef} className="flex-1 overflow-y-auto space-y-2 mb-4">
        {history.map((entry, index) => (
          <div key={index}>
            {entry.type === 'input' ? (
              <div>
                <span className="text-matrix-400">visitor@portfolio:~$</span>
                <span className="ml-2">{entry.content}</span>
              </div>
            ) : (
              <div className="text-white/80">{entry.content}</div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="text-matrix-400">visitor@portfolio:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 ml-2 bg-transparent border-none outline-none text-matrix-400"
          style={{ caretColor: '#00ff88' }}
          autoFocus
        />
        <span className="cursor-blink" />
      </form>
    </div>
  );
};

export default Terminal;
