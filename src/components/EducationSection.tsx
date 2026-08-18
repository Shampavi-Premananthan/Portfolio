import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, CheckCircle2, Award } from 'lucide-react';
import { EDUCATION_INFO } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
            <GraduationCap className="w-4 h-4 text-cyan-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Formal <span className="gradient-text-cyan">Education & Coursework</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Calendar className="w-4 h-4 text-cyan-400" />
          <span>{EDUCATION_INFO.period}</span>
        </div>
      </div>

      {/* Degree Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 relative overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Institution Details */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-display">
                  {EDUCATION_INFO.degree}
                </h3>
                <p className="text-base text-cyan-300 font-medium mt-0.5">
                  {EDUCATION_INFO.institution}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mt-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{EDUCATION_INFO.location}</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-semibold">Undergraduate Scholar</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed pt-2">
              Pursuing a specialized four-year honours degree in Artificial Intelligence at Sri Lanka's premier technological university, with rigorous focus on deep learning mathematical foundations, computer vision research, and intelligent systems engineering.
            </p>

            {/* Specialization Domains */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block font-mono">
                Core Specialization Pillars
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EDUCATION_INFO.specialization.map((spec) => (
                  <div key={spec} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-2 text-xs text-slate-300 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key Coursework Modules */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  Key Academic Curriculum
                </span>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                  UoM AI Dept
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EDUCATION_INFO.courses.map((course) => (
                  <div
                    key={course}
                    className="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 flex items-center gap-2 font-mono hover:border-cyan-500/30 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-center gap-3">
                <Award className="w-5 h-5 text-cyan-400 shrink-0" />
                <p className="text-xs text-slate-300">
                  Maintains high academic standing with active contributions to research conferences (IEEE MERCon) and campus tech societies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
