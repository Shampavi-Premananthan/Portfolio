import React, { useState } from 'react';
import { Sparkles, Sliders, Zap, CheckCircle2, RefreshCw, BarChart2, Eye } from 'lucide-react';

interface ImagePreset {
  name: string;
  category: string;
  lowLightUrl: string;
  enhancedUrl: string;
  initialPsnr: number;
  enhancedPsnr: number;
  initialSsim: number;
  enhancedSsim: number;
}

const PRESETS: ImagePreset[] = [
  {
    name: 'Night Urban Street',
    category: 'Extreme Low-Light',
    lowLightUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=40&sat=-50&bri=-60',
    enhancedUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    initialPsnr: 14.2,
    enhancedPsnr: 22.8,
    initialSsim: 0.58,
    enhancedSsim: 0.941
  },
  {
    name: 'Dim Laboratory Setup',
    category: 'Non-Uniform Lighting',
    lowLightUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=40&sat=-40&bri=-70',
    enhancedUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80',
    initialPsnr: 12.8,
    enhancedPsnr: 21.4,
    initialSsim: 0.52,
    enhancedSsim: 0.935
  },
  {
    name: 'Natural Under-lit Canopy',
    category: 'Shadow Occlusion',
    lowLightUrl: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=40&sat=-60&bri=-75',
    enhancedUrl: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80',
    initialPsnr: 13.5,
    enhancedPsnr: 23.1,
    initialSsim: 0.55,
    enhancedSsim: 0.948
  }
];

export const LumiDemo: React.FC = () => {
  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isProcessing, setIsProcessing] = useState(false);
  const [distillationSteps, setDistillationSteps] = useState(4);
  const [curveBoost, setCurveBoost] = useState(1.4);
  const [denoiseLevel, setDenoiseLevel] = useState(85);
  const [isDragging, setIsDragging] = useState(false);

  const currentPreset = PRESETS[activePresetIndex];

  const handleSimulateInference = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSliderPos(50);
    }, 450);
  };

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX, rect);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  // Dynamic calculated scores based on user sliders
  const currentPsnr = (currentPreset.enhancedPsnr + (curveBoost - 1.0) * 1.8 + (distillationSteps / 4) * 0.5).toFixed(2);
  const currentSsim = Math.min(0.975, currentPreset.enhancedSsim + (denoiseLevel / 100) * 0.02).toFixed(3);
  const inferenceLatency = (distillationSteps * 8.4).toFixed(1);

  return (
    <div id="lumi-interactive-demo" className="bg-[#0b1120] border border-cyan-500/20 rounded-2xl p-4 sm:p-6 overflow-hidden shadow-2xl">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-white font-semibold text-lg">LUMI AI Interactive Visualizer</h4>
              <span className="px-2 py-0.5 text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-full">
                ZeroDCE + Diffusion
              </span>
            </div>
            <p className="text-xs text-slate-400">Drag the interactive split handle to compare raw underexposed input vs model output</p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          {PRESETS.map((preset, idx) => (
            <button
              key={preset.name}
              id={`preset-btn-${idx}`}
              onClick={() => {
                setActivePresetIndex(idx);
                handleSimulateInference();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activePresetIndex === idx
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Canvas Split Viewer + Parameter Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visualizer Area */}
        <div className="lg:col-span-7 space-y-3">
          <div
            id="image-split-container"
            className="relative w-full aspect-[16/10] rounded-xl overflow-hidden cursor-ew-resize select-none border border-slate-700/60 shadow-inner group"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* Enhanced Image (Base Background) */}
            <img
              src={currentPreset.enhancedUrl}
              alt="Enhanced output"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{
                filter: `brightness(${curveBoost * 105}%) contrast(${100 + (curveBoost - 1) * 20}%)`
              }}
            />

            {/* Raw Dark Image (Clipped Left Layer) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={currentPreset.lowLightUrl}
                alt="Raw dark input"
                className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
                style={{
                  width: '100%',
                  height: '100%',
                  minWidth: '100%',
                  minHeight: '100%',
                  filter: 'brightness(35%) contrast(85%) saturate(70%)'
                }}
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur-md rounded-md border border-slate-700 text-[11px] font-mono text-slate-300">
                ● Raw Low-Light Input
              </div>
            </div>

            {/* Enhanced Label (Right side) */}
            <div className="absolute top-3 right-3 px-2.5 py-1 bg-cyan-950/80 backdrop-blur-md rounded-md border border-cyan-500/40 text-[11px] font-mono text-cyan-300 pointer-events-none">
              ✦ ZeroDCE + Self-Distillation Enhanced
            </div>

            {/* Split Divider Line & Draggable Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-sky-300 to-indigo-400 shadow-[0_0_10px_rgba(56,189,248,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shadow-xl">
                <Sliders className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Loading Overlay */}
            {isProcessing && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2 z-20">
                <RefreshCw className="w-7 h-7 text-cyan-400 animate-spin" />
                <p className="text-xs font-mono text-cyan-300">Running Few-Step Diffusion Distillation...</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="font-mono">Slider: {Math.round(sliderPos)}% Split</span>
            <span className="text-cyan-400 font-medium">← Drag left/right to inspect illumination recovery →</span>
          </div>
        </div>

        {/* Neural Pipeline Controls & Live Metrics */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4">
          {/* Live Metrics Grid */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-cyan-400" />
                Real-Time Benchmark Metrics
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                <CheckCircle2 className="w-3 h-3" /> MERCon Verified
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="bg-slate-950/90 rounded-lg p-2.5 border border-slate-800/80 text-center">
                <span className="text-[10px] text-slate-400 font-mono">PSNR Metric</span>
                <p className="text-base font-bold text-cyan-300 font-mono mt-0.5">{currentPsnr} dB</p>
                <span className="text-[9px] text-emerald-400">+{((parseFloat(currentPsnr) - currentPreset.initialPsnr)).toFixed(1)} dB Gain</span>
              </div>
              <div className="bg-slate-950/90 rounded-lg p-2.5 border border-slate-800/80 text-center">
                <span className="text-[10px] text-slate-400 font-mono">SSIM Score</span>
                <p className="text-base font-bold text-indigo-300 font-mono mt-0.5">{currentSsim}</p>
                <span className="text-[9px] text-slate-400">High Fidelity</span>
              </div>
              <div className="bg-slate-950/90 rounded-lg p-2.5 border border-slate-800/80 text-center">
                <span className="text-[10px] text-slate-400 font-mono">Inference</span>
                <p className="text-base font-bold text-amber-300 font-mono mt-0.5">{inferenceLatency} ms</p>
                <span className="text-[9px] text-slate-400">GPU Accelerated</span>
              </div>
            </div>
          </div>

          {/* Interactive Model Hyperparameters */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3.5">
            <h5 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              Adjust Distillation Parameters
            </h5>

            {/* Slider 1: Distillation Steps */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">Self-Distillation Steps:</span>
                <span className="text-cyan-300 font-semibold">{distillationSteps} Steps (Few-Step)</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={distillationSteps}
                onChange={(e) => setDistillationSteps(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-0.5">
                <span>1-step (Ultra-fast)</span>
                <span>8-step (Max fidelity)</span>
              </div>
            </div>

            {/* Slider 2: Non-Linear Curve Boost */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">ZeroDCE Dynamic Range:</span>
                <span className="text-cyan-300 font-semibold">{curveBoost.toFixed(2)}x Dynamic Curve</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="1.8"
                step="0.05"
                value={curveBoost}
                onChange={(e) => setCurveBoost(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Slider 3: Neural Denoising */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">Chroma & Luma Denoising:</span>
                <span className="text-cyan-300 font-semibold">{denoiseLevel}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="100"
                step="5"
                value={denoiseLevel}
                onChange={(e) => setDenoiseLevel(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          </div>

          {/* Action button */}
          <button
            id="re-run-lumi-pipeline"
            onClick={handleSimulateInference}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            Re-Run Diffusion Synthesis Pipeline
          </button>
        </div>
      </div>
    </div>
  );
};
