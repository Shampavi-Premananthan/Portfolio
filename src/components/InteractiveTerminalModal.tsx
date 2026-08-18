import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, Minimize2, Maximize2, Sparkles, Send, CornerDownLeft } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, FEATURED_PUBLICATION } from '../data/portfolioData';

interface InteractiveTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
  time: string;
}

export const InteractiveTerminalModal: React.FC<InteractiveTerminalModalProps> = ({
  isOpen,
  onClose
}) => {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 'init',
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-300 font-bold">⚡ Shampavi Premananthan — AI Researcher Interactive CLI v2.4</p>
          <p className="text-slate-400">Type <span className="text-amber-300 font-bold">help</span> to view available queries and explore research artifacts.</p>
        </div>
      ),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!isOpen) return null;

  const handleRunCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let output: React.ReactNode = null;

    switch (lower) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-cyan-400 font-bold">Available CLI Commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 pt-1">
              <div><strong className="text-amber-300">bio</strong>: View background</div>
              <div><strong className="text-amber-300">mercon</strong>: 2026 paper info</div>
              <div><strong className="text-amber-300">projects</strong>: List all 3 repos</div>
              <div><strong className="text-amber-300">skills</strong>: Core AI toolkit</div>
              <div><strong className="text-amber-300">contact</strong>: Email & links</div>
              <div><strong className="text-amber-300">clear</strong>: Reset terminal screen</div>
            </div>
          </div>
        );
        break;

      case 'bio':
      case 'about':
        output = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-white font-semibold">{PERSONAL_INFO.name} ({PERSONAL_INFO.institution})</p>
            <p>{PERSONAL_INFO.bio}</p>
            <p className="text-cyan-400">Location: {PERSONAL_INFO.location} | Status: {PERSONAL_INFO.status}</p>
          </div>
        );
        break;

      case 'mercon':
      case 'paper':
      case 'research':
        output = (
          <div className="text-xs space-y-1.5 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
            <p className="text-amber-300 font-bold">📄 {FEATURED_PUBLICATION.title}</p>
            <p className="text-slate-400">Conference: {FEATURED_PUBLICATION.conference} ({FEATURED_PUBLICATION.year})</p>
            <p className="text-slate-300">{FEATURED_PUBLICATION.abstract}</p>
          </div>
        );
        break;

      case 'projects':
      case 'repos':
        output = (
          <div className="space-y-2 text-xs">
            {PROJECTS.map(p => (
              <div key={p.id} className="p-2 rounded bg-slate-900/60 border border-slate-800">
                <span className="text-cyan-300 font-bold">{p.title}</span>
                <p className="text-slate-300 text-[11px]">{p.description}</p>
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline text-[10px]">
                  {p.githubUrl}
                </a>
              </div>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-cyan-400 font-bold">Core Stack:</p>
            <p>• Python, PyTorch, OpenCV, SWI-Prolog, SQL, JavaScript, C/C++</p>
            <p>• ZeroDCE, Denoising Diffusion, LSTM, GRU, Streamlit, Scikit-Learn</p>
            <p>• LaTeX, Linux, Git/GitHub, Kaggle, VS Code</p>
          </div>
        );
        break;

      case 'contact':
      case 'email':
        output = (
          <div className="text-xs space-y-1">
            <p className="text-emerald-400">Primary Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">{PERSONAL_INFO.email}</a></p>
            <p className="text-slate-400">Secondary Email: {PERSONAL_INFO.secondaryEmail}</p>
            <p className="text-cyan-400">GitHub: <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="underline">{PERSONAL_INFO.github}</a></p>
            <p className="text-indigo-400">LinkedIn: <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="underline">{PERSONAL_INFO.linkedin}</a></p>
          </div>
        );
        break;

      case 'clear':
      case 'cls':
        setLogs([]);
        setInputVal('');
        return;

      default:
        output = (
          <p className="text-red-400 text-xs">
            Command not recognized: "{cmd}". Type <span className="text-amber-300 font-bold">help</span> to list commands.
          </p>
        );
    }

    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: cmd,
        output,
        time
      }
    ]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div
        id="interactive-terminal-modal"
        className="w-full max-w-2xl bg-[#090d16] border border-cyan-500/40 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Terminal Header */}
        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-300 ml-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              shampavi@uom-ai: ~/portfolio (zsh)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 font-mono text-xs space-y-3 min-h-[280px] bg-[#070a11]">
          {logs.map((log) => (
            <div key={log.id} className="space-y-1">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-cyan-400">shampavi@uom:~$</span>
                <span className="text-white font-semibold">{log.command}</span>
                <span className="text-[10px] text-slate-600 ml-auto">{log.time}</span>
              </div>
              <div className="pl-3 border-l border-slate-800">{log.output}</div>
            </div>
          ))}
          <div ref={scrollEndRef} />
        </div>

        {/* Terminal Input Bar */}
        <form onSubmit={handleRunCommand} className="bg-slate-900/90 border-t border-slate-800 p-3 flex items-center gap-2">
          <span className="text-cyan-400 font-mono text-xs pl-2">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'mercon', 'projects', 'skills'..."
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder-slate-500"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
