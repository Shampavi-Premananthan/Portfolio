import React, { useState, useEffect, useRef } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  GraduationCap, 
  Sparkles, 
  BrainCircuit, 
  Award, 
  Palette, 
  MapPin, 
  Mail, 
  Github, 
  Linkedin, 
  Instagram,
  ArrowRight,
  Upload,
  Image as ImageIcon,
  Trash2,
  CheckCircle2,
  Cpu,
  BookOpen
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [customPhoto, setCustomPhoto] = useState<string | null>(PERSONAL_INFO.profilePhoto || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load persisted photo if available
  useEffect(() => {
    const saved = localStorage.getItem('shampavi_portfolio_photo');
    if (saved) {
      setCustomPhoto(saved);
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setCustomPhoto(result);
        try {
          localStorage.setItem('shampavi_portfolio_photo', result);
        } catch {
          // In case of quota exceed
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setCustomPhoto(PERSONAL_INFO.profilePhoto || null);
    localStorage.removeItem('shampavi_portfolio_photo');
  };

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Subheading */}
      <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">
        <Sparkles className="w-4 h-4 text-cyan-400" />
        <span>About Shampavi Premananthan</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Portrait Presentation & Photo Control */}
        <div className="lg:col-span-5 relative group">
          {/* Ambient Glows */}
          <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/25 via-indigo-500/20 to-purple-500/25 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          
          <div className="glass-card rounded-3xl p-4 sm:p-5 border border-cyan-500/30 shadow-2xl relative overflow-hidden bg-[#090e1a]/95 backdrop-blur-xl">
            {/* Top decorative bar */}
            <div className="flex items-center justify-between pb-3 px-1 border-b border-slate-800/80 mb-3.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-xs font-mono text-slate-400 ml-1.5">researcher-identity.card</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-[10px] font-mono text-cyan-300">
                AI Undergraduate
              </span>
            </div>

            {/* Main Portrait / Avatar Box */}
            <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950 border border-slate-700/80 shadow-inner flex flex-col items-center justify-center p-6 text-center">
              {customPhoto ? (
                <>
                  <img
                    src={customPhoto}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d19] via-transparent to-transparent opacity-80" />
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full w-full space-y-4 py-6">
                  {/* Glowing Neural Monogram */}
                  <div className="relative">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-indigo-600/30 to-purple-600/20 border-2 border-cyan-400/40 flex items-center justify-center shadow-xl shadow-cyan-500/15 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                      <span className="text-4xl sm:text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-tr from-cyan-300 via-white to-indigo-300 tracking-tight">
                        SP
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent" />
                    </div>
                    {/* Active dot */}
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    </span>
                  </div>

                  <div className="space-y-1 max-w-xs">
                    <h3 className="text-base font-bold text-white font-display">{PERSONAL_INFO.name}</h3>
                    <p className="text-xs text-cyan-300 font-mono">B.Sc. (Hons) AI @ Univ. of Moratuwa</p>
                    <p className="text-[11px] text-slate-400 font-mono">Machine Learning & Computer Vision</p>
                  </div>

                  {/* Upload button trigger */}
                  <div className="pt-2">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-300 text-xs font-mono flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-cyan-500/10"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Your Photo</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {/* Badges Overlay at bottom */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                  <span className="font-semibold">{PERSONAL_INFO.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  {customPhoto && (
                    <button
                      onClick={handleRemovePhoto}
                      title="Remove photo"
                      className="p-1.5 rounded-xl bg-red-950/80 border border-red-500/30 text-red-300 hover:text-red-200 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    title={customPhoto ? "Change Photo" : "Upload Photo"}
                    className="p-1.5 rounded-xl bg-slate-950/90 border border-slate-700 text-slate-300 hover:text-cyan-300 transition-all cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Social Links Row under card */}
            <div className="grid grid-cols-4 gap-2 mt-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-mono text-slate-300 hover:text-white transition-all"
              >
                <Github className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-mono text-slate-300 hover:text-cyan-300 transition-all"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-mono text-slate-300 hover:text-pink-400 transition-all"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                <span className="hidden sm:inline">Insta</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-mono text-slate-300 hover:text-emerald-300 transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Bio, Academic Identity, and Pillars */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white leading-tight">
              Exploring <span className="gradient-text-cyan">Machine Learning</span> & <span className="gradient-text-cyan">Computer Vision</span> at Moratuwa
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              I am an undergraduate reading for <strong className="text-white font-semibold">B.Sc. (Hons) in Artificial Intelligence</strong> at the <span className="text-cyan-300 font-medium">University of Moratuwa</span> (2024–2028). My core research focus centers on <strong className="text-white">Machine Learning, Computer Vision, and Deep Learning Architectures</strong>, with a specialized accepted conference paper on zero-reference low-light image enhancement and diffusion model self-distillation.
            </p>
            <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed font-sans">
              Alongside core ML research, I design time-series forecasting pipelines with LSTM/GRU networks, construct declarative expert systems in SWI-Prolog, and contribute actively as <span className="text-indigo-300 font-medium">Flyer Designer for AIESEC & Rotaract Club</span> and <span className="text-amber-300 font-medium">Editorial Head for IEEE BehindPage (2026)</span>.
            </p>
          </div>

          {/* 4 Feature Key Pillars Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Pillar 1 */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all group/card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover/card:scale-105 transition-transform">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-white">Machine Learning & Vision</h4>
                  <span className="text-[11px] text-slate-400">Diffusion & Low-Light CV</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Authored IEEE MERCon 2026 conference research on few-step self-distillation for real-time low-light image enhancement.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all group/card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover/card:scale-105 transition-transform">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-white">University of Moratuwa</h4>
                  <span className="text-[11px] text-slate-400">B.Sc. (Hons) AI (2024–2028)</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Specializing in neural networks, stochastic processes, knowledge representation, and algorithm complexity.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all group/card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover/card:scale-105 transition-transform">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-white">Editorial Head (2026)</h4>
                  <span className="text-[11px] text-slate-400">IEEE BehindPage 2.0</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Directing publication strategy, curating technical AI articles, and managing peer editorial workflows for IEEE.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all group/card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover/card:scale-105 transition-transform">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-white">Flyer Designer (2025–Pres)</h4>
                  <span className="text-[11px] text-slate-400">AIESEC & Rotaract Club</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Designing promotional flyers, visual identity branding, and social media creative campaigns across youth bodies.
              </p>
            </div>
          </div>

          {/* Quick Contact & Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Shampavi</span>
            </a>

            <a
              href="#projects"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-cyan-300 font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>Explore AI Repositories</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="text-xs font-mono text-slate-400 flex items-center gap-2 ml-auto">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Moratuwa, Sri Lanka</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
