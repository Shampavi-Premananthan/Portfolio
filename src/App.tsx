import React, { useState } from 'react';
import { NeuralBackground } from './components/NeuralBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FeaturedResearch } from './components/FeaturedResearch';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InteractiveTerminalModal } from './components/InteractiveTerminalModal';
import { Terminal, Sparkles, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#080c15] text-[#e2e8f0] font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Dynamic Cyber-Neural Canvas Background */}
      <NeuralBackground />

      {/* Primary Fixed Navbar */}
      <Navbar onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-12 sm:space-y-16">
        <Hero onOpenTerminal={() => setIsTerminalOpen(true)} />
        <AboutSection />
        <FeaturedResearch />
        <ProjectsSection />
        <SkillsSection />
        <LeadershipSection />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Interactive Developer CLI Modal */}
      <InteractiveTerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      {/* Floating Quick Action Button for Terminal */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="floating-terminal-btn"
          onClick={() => setIsTerminalOpen(true)}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer font-mono text-xs"
        >
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="hidden sm:inline font-semibold">AI CLI Console</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-500/30 text-cyan-300">
            `~`
          </span>
        </button>
      </div>
    </div>
  );
}
