import React from 'react';
import { Award, FileText, ExternalLink, BookOpen, CheckCircle, Github } from 'lucide-react';
import { FEATURED_PUBLICATION } from '../data/portfolioData';

export const FeaturedResearch: React.FC = () => {
  return (
    <section id="research" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>Academic Research & Conference Paper</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Conference Publication: <span className="gradient-text-cyan">{FEATURED_PUBLICATION.conference}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-medium flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Accepted for Publication ({FEATURED_PUBLICATION.year})
          </span>
        </div>
      </div>

      {/* Featured Research Main Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-cyan-500/20 relative overflow-hidden shadow-2xl">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 via-indigo-500/5 to-transparent pointer-events-none" />

        <div className="space-y-6">
          {/* Badges row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-semibold">
              IEEE MERCon 2026
            </span>
            <span className="px-3 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
              Machine Learning & Computer Vision
            </span>
            <span className="px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              Diffusion Model Distillation
            </span>
          </div>

          {/* Paper Title */}
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
            {FEATURED_PUBLICATION.title}
          </h3>

          {/* Authors & Affiliation */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300 border-y border-slate-800/80 py-3.5">
            <span className="text-slate-400 font-mono text-xs">Primary Author:</span>
            <span className="font-semibold text-cyan-300">{FEATURED_PUBLICATION.authors[0]}</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 font-mono text-xs">Affiliation:</span>
            <span className="text-slate-300 font-medium">Department of Artificial Intelligence, University of Moratuwa</span>
          </div>

          {/* Abstract Box */}
          <div className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-slate-800/80">
              <span className="flex items-center gap-2 text-cyan-400 font-semibold">
                <FileText className="w-4 h-4 text-cyan-400" />
                Paper Abstract
              </span>
              <span className="text-[11px] text-slate-500">IEEE Conference Proceedings (Peer-Reviewed)</span>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-1 font-sans">
              {FEATURED_PUBLICATION.abstract}
            </p>
          </div>

          {/* Methodology Tags & Action Links */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-2">
              {FEATURED_PUBLICATION.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Shampavi-Premananthan/LUMIAI"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-cyan-300 text-xs font-mono flex items-center gap-2 transition-all cursor-pointer"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>View Research Codebase</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
