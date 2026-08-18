import React from 'react';
import { BookOpen, Feather, Sparkles, Palette, Award, CheckCircle, ArrowUpRight } from 'lucide-react';
import { LEADERSHIP_EXPERIENCE } from '../data/portfolioData';

export const LeadershipSection: React.FC = () => {
  const getRoleIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-5 h-5" />;
      case 'Feather':
        return <Feather className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Palette':
      default:
        return <Palette className="w-5 h-5" />;
    }
  };

  return (
    <section id="leadership" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>Science Communication & Organizational Impact</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Technical Writing & <span className="gradient-text-cyan">Leadership</span>
          </h2>
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Editorial Head, Medium Tech Author & Community Builder
        </p>
      </div>

      {/* Leadership Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LEADERSHIP_EXPERIENCE.map((item, idx) => (
          <div
            key={item.organization}
            className="glass-card rounded-3xl p-6 sm:p-7 border border-slate-800 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between group shadow-xl"
          >
            <div className="space-y-4">
              {/* Header with icon & badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    {getRoleIcon(item.icon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.role}
                    </h3>
                    <span className="text-xs font-mono text-cyan-400 font-medium">
                      {item.organization}
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                  {item.period}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>

              {/* Key Contributions checklist */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                {item.keyContributions.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-400">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom tag */}
            <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between">
              <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                {item.badge}
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                University Impact
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
