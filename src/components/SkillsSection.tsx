import React, { useState } from 'react';
import { BrainCircuit, Code2, Terminal, Layers, CheckCircle2, Sparkles, Star } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5" />;
      case 'Layers':
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
            <BrainCircuit className="w-4 h-4 text-cyan-400" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Skills & <span className="gradient-text-cyan">Research Toolkit</span>
          </h2>
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Specialized in PyTorch, Computer Vision, Prolog & Deep Neural Architectures
        </p>
      </div>

      {/* Category selector chips */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const isSelected = selectedCategoryIdx === idx;
          return (
            <button
              key={cat.title}
              onClick={() => setSelectedCategoryIdx(idx)}
              className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-br from-cyan-950/50 via-slate-900 to-slate-950 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-white'
              }`}
            >
              <div
                className={`p-2.5 rounded-xl border ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                {getCategoryIcon(cat.iconName)}
              </div>
              <div className="overflow-hidden">
                <h4 className={`text-sm font-semibold truncate ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {cat.title}
                </h4>
                <span className="text-[11px] font-mono text-slate-400 block mt-0.5">
                  {cat.skills.length} core proficiencies
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Category Deep Dive */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-cyan-400">{getCategoryIcon(SKILL_CATEGORIES[selectedCategoryIdx].iconName)}</span>
              <span>{SKILL_CATEGORIES[selectedCategoryIdx].title}</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {SKILL_CATEGORIES[selectedCategoryIdx].description}
            </p>
          </div>
          <span className="px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono rounded-full self-start sm:self-auto">
            University of Moratuwa AI Stack
          </span>
        </div>

        {/* Skills list with animated progress & experience cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SKILL_CATEGORIES[selectedCategoryIdx].skills.map((skill) => (
            <div
              key={skill.name}
              className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-cyan-500/30 transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white font-mono">{skill.name}</span>
                  {skill.featured && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-mono bg-cyan-500/15 text-cyan-300 px-1.5 py-0.2 rounded border border-cyan-500/30">
                      <Star className="w-2.5 h-2.5 fill-cyan-400 text-cyan-400" />
                      Core
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400">{skill.level}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Practical experience note */}
              <p className="text-xs text-slate-400 leading-snug">
                {skill.experience}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
