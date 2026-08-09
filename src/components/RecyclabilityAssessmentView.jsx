import React from 'react';
import { Recycle, Gauge, Leaf, Factory, ArrowUpRight, Droplets, Zap, ShieldAlert } from 'lucide-react';

export function RecyclabilityAssessmentView({ recyclability }) {
  if (!recyclability) return null;

  const { recyclabilityIndex, tier, pathwayScores, environmentalOffset, destinations } = recyclability;

  return (
    <div className="glass-panel rounded-xl p-5 mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-slate-800 gap-3">
        <div className="flex items-center gap-2">
          <Recycle className="w-5 h-5 text-cyan-400" />
          <div>
            <h3 className="font-bold text-slate-100 text-lg">Recyclability & Circularity Assessment</h3>
            <p className="text-xs text-slate-400">Process pathway matching, carbon footprint savings, and circular destination routing</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="px-3.5 py-1 rounded-full text-slate-950 font-bold text-xs shadow-md"
            style={{ backgroundColor: tier.color }}
          >
            {tier.name}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Left: Overall Recyclability Gauge */}
        <div className="lg:col-span-4 bg-slate-900/80 rounded-xl p-5 border border-slate-800 flex flex-col justify-between items-center text-center">
          <div className="w-full">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Composite Recyclability Index</span>
            
            {/* Big Circular Score */}
            <div className="relative my-4 w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="transition-all duration-1000 ease-out"
                  strokeWidth="3.5"
                  strokeDasharray={`${recyclabilityIndex}, 100`}
                  stroke={tier.color}
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold font-mono text-slate-100">{recyclabilityIndex}</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">Out of 100</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 font-medium">{tier.badge}</p>
          </div>

          <div className="w-full mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            Weighted composite of Mechanical, Chemical & Sortability ratings.
          </div>
        </div>

        {/* Middle: Pathway Suitability Meters */}
        <div className="lg:col-span-4 bg-slate-900/60 rounded-xl p-5 border border-slate-800 flex flex-col justify-between">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide mb-3">Recycling Process Pathway Suitability</h4>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Mechanical Open-End Spinning</span>
                <span className="font-mono text-emerald-400">{pathwayScores.mechanical}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full transition-all duration-500" style={{ width: `${pathwayScores.mechanical}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Chemical Depolymerization / Solvent</span>
                <span className="font-mono text-cyan-400">{pathwayScores.chemical}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full transition-all duration-500" style={{ width: `${pathwayScores.chemical}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Shoddy / Insulation Downcycling</span>
                <span className="font-mono text-indigo-400">{pathwayScores.shoddyDowncycling}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full transition-all duration-500" style={{ width: `${pathwayScores.shoddyDowncycling}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Thermal Energy Recovery (WTE)</span>
                <span className="font-mono text-amber-400">{pathwayScores.thermal}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full transition-all duration-500" style={{ width: `${pathwayScores.thermal}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Environmental Impact Offsets */}
        <div className="lg:col-span-4 bg-slate-900/60 rounded-xl p-5 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Environmental Offset (per Metric Ton)</h4>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">CO2 Emissions Avoided</div>
              <div className="text-base font-extrabold font-mono text-emerald-400">{environmentalOffset.co2SavedKg} kg</div>
            </div>

            <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">Fresh Water Saved</div>
              <div className="text-base font-extrabold font-mono text-cyan-400">{environmentalOffset.waterSavedLiters.toLocaleString()} L</div>
            </div>

            <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">Landfill Diversion</div>
              <div className="text-base font-extrabold font-mono text-indigo-400">{environmentalOffset.landfillDivertedKg} kg</div>
            </div>

            <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">Energy Preserved</div>
              <div className="text-base font-extrabold font-mono text-amber-400">{environmentalOffset.energySavedKwh} kWh</div>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 mt-2">
            *LCA calculations based on HIGG MSI & EU PEF standards.
          </p>
        </div>
      </div>

      {/* Circular Destination Routing Table */}
      <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <Factory className="w-4 h-4 text-indigo-400" />
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Recommended Circular Destination Routing</h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 px-3 font-semibold">Pathway</th>
                <th className="py-2 px-3 font-semibold">Target Facility Partner</th>
                <th className="py-2 px-3 font-semibold">Feasibility Score</th>
                <th className="py-2 px-3 font-semibold">Target Output Product</th>
                <th className="py-2 px-3 font-semibold">Eco Standard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {destinations.map((d, idx) => (
                <tr key={idx} className="hover:bg-slate-800/30 transition">
                  <td className="py-2.5 px-3 font-bold text-slate-200">{d.pathway}</td>
                  <td className="py-2.5 px-3 text-slate-300">{d.partnerType}</td>
                  <td className="py-2.5 px-3 font-mono font-semibold text-emerald-400">{d.feasibility}</td>
                  <td className="py-2.5 px-3 text-slate-300">{d.outputProduct}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded text-[10px] border border-emerald-800">
                      {d.ecoBadge}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
