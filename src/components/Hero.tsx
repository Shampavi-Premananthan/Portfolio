import React, { useState, useEffect } from 'react';
import { Terminal, ArrowRight, Github, Linkedin, Mail, MapPin, Award, BookOpen, BrainCircuit, Sparkles, CheckCircle, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal }) => {
  const roles = [
    'AI Undergraduate @ University of Moratuwa',
    'Machine Learning & Computer Vision Researcher',
    'Deep Learning & Diffusion Model Specialist',
    'Low-Light Image Enhancement Researcher',
    'Time-Series Forecaster (LSTM & GRU)'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 60;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setDisplayText(currentRole.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2400);
      } else if (isDeleting && charIndex > 0) {
        setDisplayText(currentRole.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-indigo-500/15 to-purple-500/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Bio & Core Info */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Main Name & Title */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-400 text-sm font-mono">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{PERSONAL_INFO.location}</span>
                <span className="text-slate-600">•</span>
                <span className="text-indigo-400 font-semibold">{PERSONAL_INFO.institution}</span>
              </div>

              <h1 className="text-[2.6rem] xs:text-5xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.1]" style={{fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"}}>
                <span className="text-white">Hi, I'm</span>
                <span className="block name-gradient-premium mt-0.5">
                  Shampavi
                </span>
                <span className="block name-gradient-premium">
                  Premananthan
                </span>
              </h1>

              {/* Typewriter Subtitle */}
              <div className="h-8 sm:h-9 flex items-center">
                <span className="text-lg sm:text-xl font-mono text-cyan-400 font-semibold">
                  &gt; {displayText}
                  <span className="inline-block w-2 h-5 bg-cyan-400 ml-1 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Bio paragraph */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              {PERSONAL_INFO.bio}
            </p>

            {/* Research Highlight Badge */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/90 flex items-center gap-3.5 max-w-xl backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-white">Accepted IEEE MERCon 2026 Paper</span>
                  <span className="px-1.5 py-0.2 text-[10px] font-mono bg-amber-500/20 text-amber-300 rounded">IEEE</span>
                </div>
                <p className="text-slate-400 text-[11px] truncate max-w-md">
                  Few-Step Self-Distillation for Efficient Diffusion-Based Low-Light Image Enhancement
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#about"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>About Shampavi</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </a>

              <a
                href="#projects"
                className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-cyan-300 font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer"
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>AI Projects</span>
              </a>

              <button
                onClick={onOpenTerminal}
                className="px-4 py-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-mono text-xs flex items-center gap-2 transition-all cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Open CLI</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Profile & Research Telemetry Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-3xl p-5 sm:p-6 relative overflow-hidden border border-cyan-500/20 shadow-2xl">
              {/* Corner tech accent */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-cyan-500/20 via-indigo-500/10 to-transparent pointer-events-none" />

              {/* Terminal header removed */}

              {/* Quick Researcher Overview */}
              <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800/80 space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Researcher Profile</span>
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Available for ML Roles
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white font-display">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs text-cyan-300 font-mono">B.Sc. (Hons) in Artificial Intelligence</p>
                  <p className="text-xs text-slate-400">University of Moratuwa, Sri Lanka (2024–2028)</p>
                </div>
              </div>

              {/* Research Focus Matrix */}
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-400">Primary Domain:</span>
                  <span className="text-cyan-300 font-semibold">Machine Learning & CV</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-400">Published Research:</span>
                  <span className="text-amber-300 font-semibold">IEEE MERCon 2026</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-400">Design & Leadership:</span>
                  <span className="text-indigo-300 font-semibold">AIESEC & Rotaract (Flyers)</span>
                </div>
              </div>

              {/* Quick stats 2x2 grid */}
              <div className="grid grid-cols-2 gap-2 pt-3 mt-3 border-t border-slate-800/80">
                {PERSONAL_INFO.stats.map((stat) => (
                  <div key={stat.label} className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 font-mono block">{stat.label}</span>
                    <strong className="text-xs font-bold text-white font-mono mt-0.5 block">{stat.value}</strong>
                  </div>
                ))}
              </div>

              {/* Social links row */}
              <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-800/60">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white font-mono transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-cyan-300 font-mono transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-emerald-300 font-mono transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
