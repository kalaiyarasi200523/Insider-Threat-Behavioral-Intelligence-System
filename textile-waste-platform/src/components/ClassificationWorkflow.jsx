import React from 'react';
import { GitMerge, CheckCircle, ArrowRight, Dna, ShieldCheck } from 'lucide-react';

export function ClassificationWorkflow({ classification }) {
  if (!classification) return null;

  const { primaryMaterial, blendRatios, weaveType, confidence, classificationWorkflowSteps, spectralFingerprint } = classification;

  return (
    <div className="glass-panel rounded-xl p-5 mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-slate-800 gap-3">
        <div className="flex items-center gap-2">
          <GitMerge className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="font-bold text-slate-100 text-lg">Material Classification Workflow</h3>
            <p className="text-xs text-slate-400">Automated multi-stage fabric composition and weave inference pipeline</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Classification Confidence</div>
            <div className="text-xl font-bold font-mono text-emerald-400">{confidence}%</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 4-Step Pipeline Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        {classificationWorkflowSteps.map((stepItem, idx) => (
          <div
            key={idx}
            className="bg-slate-900/90 rounded-lg p-3.5 border border-slate-800 relative group hover:border-indigo-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-6 h-6 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-700/50 text-xs font-bold font-mono flex items-center justify-center">
                0{stepItem.step}
              </span>
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-400" /> {stepItem.durationMs}ms
              </span>
            </div>
            <h4 className="text-xs font-bold text-slate-200 mb-1">{stepItem.name}</h4>
            <p className="text-[11px] text-slate-400 leading-snug">{stepItem.detail}</p>
          </div>
        ))}
      </div>

      {/* Primary Classification Result & Fiber Ratio Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Material Composition Breakdown */}
        <div className="lg:col-span-7 bg-slate-900/60 rounded-xl p-4 border border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Inferred Primary Material</span>
              <h4 className="text-lg font-extrabold text-slate-100">{primaryMaterial}</h4>
            </div>
            <span className="px-3 py-1 bg-indigo-950/80 text-indigo-300 text-xs font-mono font-semibold rounded-full border border-indigo-800">
              Weave: {weaveType}
            </span>
          </div>

          {/* Composite Fiber Stack Bar */}
          <div className="mb-4">
            <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
              {blendRatios.map((b, i) => (
                <div
                  key={i}
                  className="h-full transition-all duration-700"
                  style={{ width: `${b.ratio}%`, backgroundColor: b.color }}
                  title={`${b.fiber}: ${b.ratio}%`}
                ></div>
              ))}
            </div>
          </div>

          {/* Fiber List Details */}
          <div className="space-y-2">
            {blendRatios.map((b, i) => (
              <div key={i} className="flex items-center justify-between text-xs p-2 bg-slate-950/40 rounded border border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }}></span>
                  <span className="font-semibold text-slate-200">{b.fiber}</span>
                  <span className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                    {b.type}
                  </span>
                </div>
                <span className="font-mono font-bold text-slate-100">{b.ratio}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Spectral Fingerprint Diagnostics */}
        <div className="lg:col-span-5 bg-slate-900/60 rounded-xl p-4 border border-slate-800/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Dna className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Molecular Spectral Fingerprint</h4>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between p-2 rounded bg-slate-950/50 border border-slate-800">
                <span className="text-slate-400">NIR Absorption Peak:</span>
                <span className="font-mono text-emerald-400 font-semibold">{spectralFingerprint.absorptionPeak}</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950/50 border border-slate-800">
                <span className="text-slate-400">Fiber Crystallinity Index:</span>
                <span className="font-mono text-cyan-400 font-semibold">{spectralFingerprint.crystallinityIndex}%</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950/50 border border-slate-800">
                <span className="text-slate-400">Moisture Regain Standard:</span>
                <span className="font-mono text-indigo-400 font-semibold">{spectralFingerprint.moistureRegainRate}</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-800">
            Validated against standard textile database (ISO 2076 & ASTM D629).
          </p>
        </div>
      </div>
    </div>
  );
}
