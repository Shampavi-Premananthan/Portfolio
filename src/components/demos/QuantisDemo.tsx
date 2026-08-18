import React, { useState, useMemo } from 'react';
import { TrendingUp, Activity, Cpu, Layers, BarChart, RefreshCw } from 'lucide-react';

interface StockData {
  ticker: string;
  name: string;
  basePrice: number;
  volatility: number;
  trend: number; // positive or negative
}

const STOCKS: StockData[] = [
  { ticker: 'NVDA', name: 'Nvidia Corp (AI Hardware)', basePrice: 128.5, volatility: 3.2, trend: 0.8 },
  { ticker: 'AAPL', name: 'Apple Inc', basePrice: 224.3, volatility: 1.6, trend: 0.4 },
  { ticker: 'TSLA', name: 'Tesla Motors', basePrice: 215.0, volatility: 4.5, trend: 0.2 },
  { ticker: 'MSFT', name: 'Microsoft Azure AI', basePrice: 445.0, volatility: 2.1, trend: 0.6 }
];

export const QuantisDemo: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState<StockData>(STOCKS[0]);
  const [modelType, setModelType] = useState<'LSTM' | 'GRU' | 'Ensemble'>('LSTM');
  const [lookbackDays, setLookbackDays] = useState<number>(60);
  const [forecastDays, setForecastDays] = useState<number>(14);
  const [isTraining, setIsTraining] = useState<boolean>(false);

  // Generate deterministic synthetic stock curves for demo
  const chartPoints = useMemo(() => {
    const historyCount = 45;
    const points: { day: number; actual?: number; predicted?: number; upperBound?: number; lowerBound?: number }[] = [];
    
    let current = selectedStock.basePrice;
    
    // Past historical days
    for (let i = -historyCount; i <= 0; i++) {
      const noise = (Math.sin(i * 0.4) + Math.cos(i * 0.7)) * selectedStock.volatility;
      current = current + noise * 0.5 + selectedStock.trend * 0.2;
      points.push({
        day: i,
        actual: parseFloat(current.toFixed(2))
      });
    }

    const lastActual = points[points.length - 1].actual || selectedStock.basePrice;
    let predCurrent = lastActual;

    // Future predicted days
    for (let j = 1; j <= forecastDays; j++) {
      const modelFactor = modelType === 'LSTM' ? 0.95 : modelType === 'GRU' ? 1.05 : 1.0;
      const stepTrend = (selectedStock.trend * 0.8 + Math.sin(j * 0.5) * 0.6) * modelFactor;
      predCurrent = predCurrent + stepTrend;
      const uncertainty = (j * 0.45 * (selectedStock.volatility / 2));

      points.push({
        day: j,
        predicted: parseFloat(predCurrent.toFixed(2)),
        upperBound: parseFloat((predCurrent + uncertainty).toFixed(2)),
        lowerBound: parseFloat((predCurrent - uncertainty).toFixed(2))
      });
    }

    return points;
  }, [selectedStock, modelType, forecastDays]);

  const handleRetrain = () => {
    setIsTraining(true);
    setTimeout(() => {
      setIsTraining(false);
    }, 600);
  };

  // Metrics
  const calculatedMape = (modelType === 'Ensemble' ? 1.82 : modelType === 'LSTM' ? 2.14 : 2.38).toFixed(2);
  const calculatedR2 = (modelType === 'Ensemble' ? 0.962 : modelType === 'LSTM' ? 0.948 : 0.939).toFixed(3);
  const trainingEpochs = 150;

  // Chart rendering math
  const allValues = chartPoints.map(p => [p.actual, p.predicted, p.upperBound, p.lowerBound]).flat().filter((v): v is number => v !== undefined);
  const minVal = Math.min(...allValues) * 0.96;
  const maxVal = Math.max(...allValues) * 1.04;
  const range = maxVal - minVal || 1;

  const svgWidth = 600;
  const svgHeight = 220;
  const paddingX = 40;
  const paddingY = 20;

  const getX = (index: number) => paddingX + (index / (chartPoints.length - 1)) * (svgWidth - paddingX * 2);
  const getY = (val: number) => svgHeight - paddingY - ((val - minVal) / range) * (svgHeight - paddingY * 2);

  // SVG paths
  const historicalPoints = chartPoints.filter(p => p.day <= 0);
  const forecastPoints = chartPoints.filter(p => p.day >= 0);

  const historyPath = historicalPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(p.actual!)}`).join(' ');
  const forecastPath = forecastPoints.map((p, idx) => {
    const globalIdx = historicalPoints.length - 1 + idx;
    const val = p.day === 0 ? p.actual! : p.predicted!;
    return `${idx === 0 ? 'M' : 'L'} ${getX(globalIdx)} ${getY(val)}`;
  }).join(' ');

  // Confidence area path
  const upperPath = forecastPoints.map((p, idx) => {
    const globalIdx = historicalPoints.length - 1 + idx;
    const val = p.day === 0 ? p.actual! : p.upperBound!;
    return `${idx === 0 ? 'M' : 'L'} ${getX(globalIdx)} ${getY(val)}`;
  }).join(' ');

  const lowerPathReversed = [...forecastPoints].reverse().map((p, idx) => {
    const revIdx = forecastPoints.length - 1 - idx;
    const globalIdx = historicalPoints.length - 1 + revIdx;
    const val = p.day === 0 ? p.actual! : p.lowerBound!;
    return `L ${getX(globalIdx)} ${getY(val)}`;
  }).join(' ');

  const confidenceArea = `${upperPath} ${lowerPathReversed} Z`;

  return (
    <div id="quantis-interactive-demo" className="bg-[#0b1120] border border-indigo-500/20 rounded-2xl p-4 sm:p-6 overflow-hidden shadow-2xl">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-white font-semibold text-lg">Quantis: Recurrent Neural Forecaster</h4>
              <span className="px-2 py-0.5 text-xs font-mono bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-full">
                LSTM + GRU Engine
              </span>
            </div>
            <p className="text-xs text-slate-400">Deep time-series model forecasting multi-step ahead price movements</p>
          </div>
        </div>

        {/* Ticker selector */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          {STOCKS.map(st => (
            <button
              key={st.ticker}
              id={`ticker-${st.ticker}`}
              onClick={() => {
                setSelectedStock(st);
                handleRetrain();
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                selectedStock.ticker === st.ticker
                  ? 'bg-indigo-500 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {st.ticker}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Chart Visualizer + Control Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chart View */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative bg-slate-950/80 border border-slate-800 rounded-xl p-3 overflow-hidden shadow-inner">
            {/* Legend & Stats banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-slate-300 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
                  Historical Actual
                </span>
                <span className="flex items-center gap-1.5 text-indigo-300 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400"></span>
                  {modelType} Forecast Curve
                </span>
                <span className="flex items-center gap-1.5 text-slate-500 font-mono text-[11px]">
                  <span className="w-2 h-2 rounded bg-indigo-500/20 border border-indigo-500/40"></span>
                  95% Confidence Band
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-400 font-mono">
                  Current: <strong className="text-white">${selectedStock.basePrice.toFixed(2)}</strong>
                </span>
              </div>
            </div>

            {/* SVG Forecast Graph */}
            <div className="relative w-full h-[220px]">
              {isTraining && (
                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-2">
                  <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin" />
                  <span className="text-xs font-mono text-indigo-300">Computing Recurrent Tensor Passes...</span>
                </div>
              )}
              
              <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full">
                {/* Horizontal Grid lines */}
                {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
                  const y = paddingY + ratio * (svgHeight - paddingY * 2);
                  const priceLabel = (maxVal - ratio * range).toFixed(1);
                  return (
                    <g key={idx}>
                      <line x1={paddingX} y1={y} x2={svgWidth - paddingX} y2={y} stroke="rgba(51, 65, 85, 0.3)" strokeDasharray="3 3" />
                      <text x={paddingX - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9" fontFamily="monospace">
                        ${priceLabel}
                      </text>
                    </g>
                  );
                })}

                {/* Today split vertical marker */}
                {(() => {
                  const splitX = getX(historicalPoints.length - 1);
                  return (
                    <g>
                      <line x1={splitX} y1={paddingY} x2={splitX} y2={svgHeight - paddingY} stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 2" />
                      <text x={splitX} y={paddingY - 5} textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                        TODAY (T=0)
                      </text>
                    </g>
                  );
                })()}

                {/* Confidence Interval Band */}
                <path d={confidenceArea} fill="rgba(99, 102, 241, 0.15)" stroke="none" />

                {/* Historical Actual Line */}
                <path d={historyPath} fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />

                {/* Forecast Line */}
                <path d={forecastPath} fill="none" stroke="#a855f7" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono px-2 pt-1 border-t border-slate-900">
              <span>Past 45-Day Training History</span>
              <span className="text-indigo-400">+{forecastDays} Days Recurrent Neural Forecast Horizon</span>
            </div>
          </div>

          {/* Model Architecture Comparison */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => { setModelType('LSTM'); handleRetrain(); }}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                modelType === 'LSTM'
                  ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-semibold">Stacked LSTM</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">Cell state memory & forget gates</p>
            </button>

            <button
              onClick={() => { setModelType('GRU'); handleRetrain(); }}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                modelType === 'GRU'
                  ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Activity className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-semibold">Bi-Dir GRU</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">Fast update & reset gate dynamics</p>
            </button>

            <button
              onClick={() => { setModelType('Ensemble'); handleRetrain(); }}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                modelType === 'Ensemble'
                  ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-semibold">Hybrid Ensemble</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">Weighted recurrent consensus</p>
            </button>
          </div>
        </div>

        {/* Hyperparameter Config & Validation Metrics */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <BarChart className="w-3.5 h-3.5 text-indigo-400" />
              Validation Telemetry
            </span>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-xs text-slate-400 font-mono">Mean Abs % Error (MAPE)</span>
                <span className="text-xs font-mono font-bold text-emerald-400">{calculatedMape}%</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-xs text-slate-400 font-mono">R² Determination Score</span>
                <span className="text-xs font-mono font-bold text-indigo-300">{calculatedR2}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-xs text-slate-400 font-mono">Training Epochs</span>
                <span className="text-xs font-mono text-slate-300">{trainingEpochs} Epochs (Early Stopping)</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <h5 className="text-xs font-semibold text-slate-300">Feature Preprocessing Controls</h5>
            
            {/* Lookback slider */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">Lookback Sequence (L):</span>
                <span className="text-indigo-300 font-semibold">{lookbackDays} Days</span>
              </div>
              <input
                type="range"
                min="30"
                max="90"
                step="15"
                value={lookbackDays}
                onChange={(e) => { setLookbackDays(parseInt(e.target.value)); handleRetrain(); }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
            </div>

            {/* Forecast horizon */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">Forecast Horizon (H):</span>
                <span className="text-indigo-300 font-semibold">{forecastDays} Days Ahead</span>
              </div>
              <input
                type="range"
                min="7"
                max="30"
                step="7"
                value={forecastDays}
                onChange={(e) => { setForecastDays(parseInt(e.target.value)); handleRetrain(); }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
            </div>
          </div>

          <button
            onClick={handleRetrain}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-white" />
            Re-Fit Recurrent Neural Weights
          </button>
        </div>
      </div>
    </div>
  );
};
