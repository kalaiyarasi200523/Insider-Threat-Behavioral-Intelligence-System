import React from 'react';
import { Package, ShieldAlert, Award, ArrowUpRight, Filter, AlertOctagon } from 'lucide-react';

export function WasteCategorizationView({ wasteData }) {
  if (!wasteData) return null;

  const {
    wasteCategory,
    categoryDescription,
    industrialGrade,
    gradeBadgeColor,
    gradeSummary,
    purityRating,
    sortingWarnings,
    sortabilityScore,
    suggestedSortingBin
  } = wasteData;

  return (
    <div className="glass-panel rounded-xl p-5 mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-slate-800 gap-3">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="font-bold text-slate-100 text-lg">Waste Categorization & Industrial Grading</h3>
            <p className="text-xs text-slate-400">Sorting stream designation, defect detection, and quality grading matrix</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Assigned Sorting Bin:</span>
          <span className="px-3 py-1 bg-slate-900 text-emerald-400 font-mono text-xs font-bold rounded-lg border border-emerald-500/40">
            {suggestedSortingBin}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Industrial Quality Grade Card */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-xl p-5 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Industrial Quality Grade</span>
            <div className="flex items-center gap-3 my-2">
              <span
                className="px-3.5 py-1.5 rounded-full text-slate-950 font-extrabold text-sm shadow-md"
                style={{ backgroundColor: gradeBadgeColor }}
              >
                {industrialGrade}
              </span>
              <span className="text-xs text-slate-300 font-medium">Purity: <strong className="font-mono text-emerald-400">{purityRating}%</strong></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mt-2">{gradeSummary}</p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800">
            <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
              <span>Automated Optical Sortability Index</span>
              <span className="font-mono text-emerald-400">{sortabilityScore} / 100</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-400 h-full transition-all duration-500"
                style={{ width: `${sortabilityScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Right: Waste Stream Category & Sorting Warnings */}
        <div className="lg:col-span-7 space-y-4">
          {/* Category Description */}
          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <Filter className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Waste Stream Classification</h4>
            </div>
            <h5 className="text-base font-bold text-slate-100 mb-1">{wasteCategory}</h5>
            <p className="text-xs text-slate-400 leading-relaxed">{categoryDescription}</p>
          </div>

          {/* Sorting Warnings & Contamination Rules */}
          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <AlertOctagon className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Automated Sorting Warnings & Protocols</h4>
            </div>

            <ul className="space-y-2">
              {sortingWarnings.map((warn, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/40 p-2 rounded border border-slate-800/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                  <span>{warn}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
