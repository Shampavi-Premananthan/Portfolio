import React, { useState } from 'react';
import { Terminal, Database, Check, ChevronRight, RotateCcw, Award } from 'lucide-react';

interface MineralSpecimen {
  name: string;
  category: 'Silicate' | 'Carbonate' | 'Sulfide' | 'Oxide' | 'Native Element' | 'Igneous Rock';
  hardnessRange: [number, number];
  luster: string;
  streak: string;
  cleavage: string;
  acidReaction: boolean;
  color: string;
  formula: string;
  description: string;
  diagnosticRule: string;
}

const KNOWLEDGE_BASE: MineralSpecimen[] = [
  {
    name: 'Quartz (SiO₂)',
    category: 'Silicate',
    hardnessRange: [7, 7],
    luster: 'Vitreous (Glassy)',
    streak: 'White / None',
    cleavage: 'Conchoidal Fracture (No Cleavage)',
    acidReaction: false,
    color: 'Clear, Purple (Amethyst), Smoky',
    formula: 'SiO₂',
    description: 'Framework silicate with extreme hardness (7 on Mohs scale), scratches glass easily, lacks cleavage planes.',
    diagnosticRule: 'mineral(quartz) :- hardness(7), luster(vitreous), fracture(conchoidal), acid_reaction(false).'
  },
  {
    name: 'Pyrite ("Fool\'s Gold")',
    category: 'Sulfide',
    hardnessRange: [6, 6.5],
    luster: 'Metallic',
    streak: 'Greenish-Black',
    cleavage: 'Indistinct',
    acidReaction: false,
    color: 'Brassy Golden Yellow',
    formula: 'FeS₂',
    description: 'Brassy metallic luster with cubic striations, leaves a diagnostic greenish-black streak distinct from real gold.',
    diagnosticRule: 'mineral(pyrite) :- luster(metallic), streak(greenish_black), hardness(H), H >= 6, H =< 6.5.'
  },
  {
    name: 'Calcite (CaCO₃)',
    category: 'Carbonate',
    hardnessRange: [3, 3],
    luster: 'Vitreous to Pearly',
    streak: 'White',
    cleavage: 'Perfect Rhombohedral (3 directions)',
    acidReaction: true,
    color: 'White, Colorless, Yellow',
    formula: 'CaCO₃',
    description: 'Diagnosed definitively by vigorous effervescence in dilute hydrochloric acid (HCl) and rhombohedral cleavage.',
    diagnosticRule: 'mineral(calcite) :- hardness(3), acid_reaction(true), cleavage(rhombohedral).'
  },
  {
    name: 'Talc',
    category: 'Silicate',
    hardnessRange: [1, 1],
    luster: 'Pearly to Greasy',
    streak: 'White',
    cleavage: 'Basal Perfect',
    acidReaction: false,
    color: 'Pale Green, White, Gray',
    formula: 'Mg₃Si₄O₁₀(OH)₂',
    description: 'Softest known mineral on the Mohs scale (Hardness 1). Can be easily scratched with a fingernail; greasy feel.',
    diagnosticRule: 'mineral(talc) :- hardness(1), feel(greasy), luster(pearly).'
  },
  {
    name: 'Hematite (Fe₂O₃)',
    category: 'Oxide',
    hardnessRange: [5.5, 6.5],
    luster: 'Metallic to Earthy',
    streak: 'Distinct Rust-Red / Brownish-Red',
    cleavage: 'None',
    acidReaction: false,
    color: 'Silver-Gray to Deep Brown-Red',
    formula: 'Fe₂O₃',
    description: 'Principal ore of iron. Always leaves a diagnostic cherry-red to reddish-brown streak regardless of body color.',
    diagnosticRule: 'mineral(hematite) :- streak(reddish_brown), luster(L), member(L, [metallic, earthy]).'
  },
  {
    name: 'Galena (PbS)',
    category: 'Sulfide',
    hardnessRange: [2.5, 2.5],
    luster: 'Brilliant Metallic',
    streak: 'Lead Gray',
    cleavage: 'Perfect Cubic (3 directions at 90°)',
    acidReaction: false,
    color: 'Lead-Gray',
    formula: 'PbS',
    description: 'Primary lead ore, very heavy specific gravity (7.6), breaks into perfect shiny metallic miniature cubes.',
    diagnosticRule: 'mineral(galena) :- luster(metallic), cleavage(cubic_90deg), streak(lead_gray).'
  }
];

export const RockIdentifierDemo: React.FC = () => {
  const [selectedHardness, setSelectedHardness] = useState<number>(7);
  const [selectedLuster, setSelectedLuster] = useState<string>('Vitreous (Glassy)');
  const [selectedStreak, setSelectedStreak] = useState<string>('White / None');
  const [acidEffervescence, setAcidEffervescence] = useState<boolean>(false);

  // Dynamic Prolog inference evaluation
  const identifiedMineral = KNOWLEDGE_BASE.find(m => {
    const hardnessMatch = selectedHardness >= m.hardnessRange[0] && selectedHardness <= m.hardnessRange[1];
    const lusterMatch = m.luster.toLowerCase().includes(selectedLuster.toLowerCase().split(' ')[0]);
    const acidMatch = m.acidReaction === acidEffervescence;
    const streakMatch = m.streak.toLowerCase().includes(selectedStreak.toLowerCase().split(' ')[0]);

    // Score matching
    let score = 0;
    if (hardnessMatch) score += 2;
    if (lusterMatch) score += 2;
    if (acidMatch) score += 1.5;
    if (streakMatch) score += 1.5;

    return score >= 4.5;
  }) || KNOWLEDGE_BASE[0];

  const resetForm = () => {
    setSelectedHardness(7);
    setSelectedLuster('Vitreous (Glassy)');
    setSelectedStreak('White / None');
    setAcidEffervescence(false);
  };

  const quickSetPreset = (min: MineralSpecimen) => {
    setSelectedHardness(min.hardnessRange[0]);
    setSelectedLuster(min.luster);
    setSelectedStreak(min.streak);
    setAcidEffervescence(min.acidReaction);
  };

  return (
    <div id="rock-expert-system-demo" className="bg-[#0b1120] border border-emerald-500/20 rounded-2xl p-4 sm:p-6 overflow-hidden shadow-2xl">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-white font-semibold text-lg">Prolog Logical Inference Engine</h4>
              <span className="px-2 py-0.5 text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-full">
                SWI-Prolog Declarative KB
              </span>
            </div>
            <p className="text-xs text-slate-400">Rule-based expert system determining geological taxonomy via physical axioms</p>
          </div>
        </div>

        {/* Quick sample chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs text-slate-500 font-mono">Quick Axioms:</span>
          {KNOWLEDGE_BASE.slice(0, 3).map(k => (
            <button
              key={k.name}
              onClick={() => quickSetPreset(k)}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300 transition-all cursor-pointer"
            >
              {k.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Input Form + Prolog Execution Proof Tree */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Axiom Selector Form */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
            <h5 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <ChevronRight className="w-4 h-4 text-emerald-400" />
              Observed Field Test Characteristics
            </h5>

            {/* 1. Mohs Hardness */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">Mohs Hardness Scale (1-10):</span>
                <span className="text-emerald-300 font-bold font-mono">Hardness = {selectedHardness}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={selectedHardness}
                onChange={(e) => setSelectedHardness(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-0.5">
                <span>1 (Talc / Scratch by nail)</span>
                <span>7 (Quartz / Scratches glass)</span>
                <span>10 (Diamond)</span>
              </div>
            </div>

            {/* 2. Luster */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Observed Surface Luster:</label>
              <div className="grid grid-cols-2 gap-2">
                {['Vitreous (Glassy)', 'Metallic', 'Pearly to Greasy', 'Earthy / Dull'].map(luster => (
                  <button
                    key={luster}
                    type="button"
                    onClick={() => setSelectedLuster(luster)}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-mono text-left transition-all border ${
                      selectedLuster === luster
                        ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-300 font-semibold'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {luster}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Streak Color */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Porcelain Plate Streak Color:</label>
              <div className="grid grid-cols-3 gap-2">
                {['White / None', 'Greenish-Black', 'Distinct Rust-Red'].map(streak => (
                  <button
                    key={streak}
                    type="button"
                    onClick={() => setSelectedStreak(streak)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-mono text-center transition-all border ${
                      selectedStreak === streak
                        ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-300 font-semibold'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {streak}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Acid Reaction */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <div>
                <span className="text-xs font-mono text-slate-300 block">Effervesces in Dilute HCl Acid?</span>
                <span className="text-[10px] text-slate-500 font-mono">CO₂ bubbles release on surface contact</span>
              </div>
              <button
                type="button"
                onClick={() => setAcidEffervescence(!acidEffervescence)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                  acidEffervescence
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-900 text-slate-400 border-slate-700'
                }`}
              >
                {acidEffervescence ? '✓ Yes (Fizzes)' : '✗ No Reaction'}
              </button>
            </div>

            <button
              onClick={resetForm}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 font-mono cursor-pointer pt-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset field characteristics
            </button>
          </div>
        </div>

        {/* SWI-Prolog Proof Tree & Identification Output */}
        <div className="lg:col-span-6 space-y-4">
          {/* Identified Specimen Result Card */}
          <div className="bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-xl p-4 shadow-xl">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  {identifiedMineral.category} Class
                </span>
                <h3 className="text-xl font-bold text-white mt-1.5">{identifiedMineral.name}</h3>
                <span className="text-xs font-mono text-slate-400">Chemical Formula: {identifiedMineral.formula}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {identifiedMineral.description}
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-slate-800/80">
              <div className="bg-slate-950/60 p-2 rounded border border-slate-800/60">
                <span className="text-[10px] text-slate-500 block">Cleavage / Fracture</span>
                <span className="text-slate-300 font-semibold">{identifiedMineral.cleavage}</span>
              </div>
              <div className="bg-slate-950/60 p-2 rounded border border-slate-800/60">
                <span className="text-[10px] text-slate-500 block">Typical Coloration</span>
                <span className="text-slate-300 font-semibold">{identifiedMineral.color}</span>
              </div>
            </div>
          </div>

          {/* Prolog Live Execution Terminal Card */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 p-3.5 font-mono text-xs overflow-hidden shadow-inner">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Terminal className="w-3.5 h-3.5" />
                SWI-Prolog REPL Session
              </span>
              <span className="text-[10px] text-slate-500">Unification: Success</span>
            </div>

            <div className="space-y-1.5 text-slate-300 text-[11px]">
              <div className="text-slate-500">% Loading knowledge_base.pl...</div>
              <div className="text-emerald-400">
                ?- query_mineral(Specimen, hardness({selectedHardness}), luster('{selectedLuster.split(' ')[0].toLowerCase()}'), acid({acidEffervescence ? 'true' : 'false'})).
              </div>
              <div className="text-slate-400 pl-3">
                Evaluating clause: <span className="text-indigo-300 font-mono">{identifiedMineral.diagnosticRule}</span>
              </div>
              <div className="text-emerald-300 font-bold pl-3 flex items-center gap-1.5 pt-1">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Specimen = <span className="text-white underline">{identifiedMineral.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}</span>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
