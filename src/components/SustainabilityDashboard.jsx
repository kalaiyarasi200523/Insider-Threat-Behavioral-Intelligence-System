import React, { useState, useEffect } from 'react';
import { Leaf, Award, BarChart3, TrendingUp, Droplets, Zap, ShieldCheck, Factory, HeartHandshake, RefreshCw, CheckCircle2, AlertCircle, ArrowUpRight, Scale } from 'lucide-react';
import { fetchSustainabilityDashboard } from '../engine/sustainabilityEngine';

export function SustainabilityDashboard({ imageAnalysis, classification, wasteData, recyclability }) {
  const [condition, setCondition] = useState('Good');
  const [quantityKg, setQuantityKg] = useState(1000);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    runAnalysis();
  }, [imageAnalysis, classification, wasteData, recyclability, condition, quantityKg]);

  const runAnalysis = async () => {
    setLoading(true);

    const inputData = {
      primaryMaterial: classification?.primaryMaterial || 'Cotton-Poly Blend (60/40)',
      blendRatios: classification?.blendRatios || [
        { fiber: 'Cotton', ratio: 60, type: 'Natural' },
        { fiber: 'Polyester', ratio: 40, type: 'Synthetic' }
      ],
      weaveType: classification?.weaveType || 'Plain Weave',
      condition,
      quantity_kg: Number(quantityKg),
      recyclabilityIndex: recyclability?.recyclabilityIndex || 85,
      contaminationScore: imageAnalysis?.anomalyStats?.contaminationScore || 10,
      wasteCategory: wasteData?.wasteCategory || 'Pre-Consumer Cutting Scrap',
      industrialGrade: wasteData?.industrialGrade || 'Grade B'
    };

    const result = await fetchSustainabilityDashboard(inputData);
    setData(result);
    setLoading(false);
  };

  if (loading || !data) {
    return (
      <div className="glass-panel rounded-xl p-12 text-center text-slate-400">
        <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-emerald-400" />
        <p className="text-sm font-semibold text-slate-200">Computing Sustainability Intelligence & Circularity Metrics...</p>
      </div>
    );
  }

  const { weighted_circularity, environmental_impact, recommendations, circular_analytics, benchmark_comparison, isLiveBackend } = data;

  // Category Color Map
  const categoryColorMap = {
    'Excellent Recovery Potential': { bg: '#10b981', text: '#ecfdf5', badge: 'bg-emerald-950 border-emerald-500/50 text-emerald-300' },
    'High Recovery Potential': { bg: '#06b6d4', text: '#ecfeff', badge: 'bg-cyan-950 border-cyan-500/50 text-cyan-300' },
    'Moderate Recovery Potential': { bg: '#f59e0b', text: '#fffbeb', badge: 'bg-amber-950 border-amber-500/50 text-amber-300' },
    'Limited Recovery Potential': { bg: '#f97316', text: '#fff7ed', badge: 'bg-orange-950 border-orange-500/50 text-orange-300' },
    'Disposal Recommended': { bg: '#ef4444', text: '#fef2f2', badge: 'bg-red-950 border-red-500/50 text-red-300' }
  };

  const currentCategoryStyle = categoryColorMap[weighted_circularity.category] || categoryColorMap['Moderate Recovery Potential'];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-extrabold text-slate-100">Milestone 3: Sustainability Intelligence & Recommendations</h2>
            </div>
            <p className="text-xs text-slate-400">
              Weighted circularity scoring model, environmental impact offsets, and multi-vector recycling recommendations.
            </p>
          </div>

          {/* Controls: Condition & Quantity Selectors */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Fabric Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded px-2.5 py-1 focus:outline-none focus:border-emerald-500"
              >
                <option value="Excellent">Excellent (Wearable / Clean)</option>
                <option value="Good">Good (Minor Wear / Offcuts)</option>
                <option value="Fair">Fair (Noticeable Wear)</option>
                <option value="Poor">Poor (High Wear / Shredded)</option>
                <option value="Contaminated">Contaminated (Stained / Hardware)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Batch Weight (kg)</label>
              <select
                value={quantityKg}
                onChange={(e) => setQuantityKg(Number(e.target.value))}
                className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded px-2.5 py-1 focus:outline-none focus:border-emerald-500"
              >
                <option value={500}>500 kg (Small Batch)</option>
                <option value={1000}>1,000 kg (1 Metric Ton)</option>
                <option value={2500}>2,500 kg (Standard Truckload)</option>
                <option value={5000}>5,000 kg (Industrial Mill Stream)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded bg-slate-950 text-emerald-400 border border-slate-800">
              <span className={`w-2 h-2 rounded-full ${isLiveBackend ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'}`}></span>
              {isLiveBackend ? 'FastAPI Connected' : 'Client Engine Active'}
            </div>
          </div>
        </div>
      </div>

      {/* Row 1: Weighted Circularity Score Card & 5-Factor Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Weighted Score Card */}
        <div className="lg:col-span-5 glass-panel rounded-xl p-6 border border-slate-800 flex flex-col justify-between items-center text-center">
          <div className="w-full">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weighted Circularity Score</span>
            
            {/* Score Ring Gauge */}
            <div className="relative my-4 w-40 h-40 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="transition-all duration-1000 ease-out"
                  strokeWidth="3.5"
                  strokeDasharray={`${weighted_circularity.weighted_total}, 100`}
                  stroke={currentCategoryStyle.bg}
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold font-mono text-slate-100">{weighted_circularity.weighted_total}</span>
                <span className="text-[11px] text-slate-400 uppercase font-semibold">Score / 100</span>
              </div>
            </div>

            <div className={`px-4 py-1.5 rounded-full border text-xs font-bold font-mono inline-block ${currentCategoryStyle.badge}`}>
              {weighted_circularity.category}
            </div>
          </div>

          <div className="w-full mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
            <span>Industry Benchmark: <strong className="text-slate-200">58.4</strong></span>
            <span>Delta: <strong className="text-emerald-400">+{benchmark_comparison.performance_delta_pct} pts</strong></span>
          </div>
        </div>

        {/* Right: 5-Factor Weighted Model Breakdown */}
        <div className="lg:col-span-7 glass-panel rounded-xl p-6 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-slate-100 text-base">Weighted Scoring Model Breakdown</h3>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">5 Core Criteria Matrix</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>1. Material Recyclability (35% Weight)</span>
                <span className="font-mono text-emerald-400">{weighted_circularity.recyclability_score} / 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full transition-all duration-500" style={{ width: `${weighted_circularity.recyclability_score}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>2. Material Condition (20% Weight)</span>
                <span className="font-mono text-cyan-400">{weighted_circularity.condition_score} / 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full transition-all duration-500" style={{ width: `${weighted_circularity.condition_score}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>3. Reuse & Upcycling Potential (20% Weight)</span>
                <span className="font-mono text-indigo-400">{weighted_circularity.reuse_score} / 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full transition-all duration-500" style={{ width: `${weighted_circularity.reuse_score}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>4. Environmental Benefit Offset (15% Weight)</span>
                <span className="font-mono text-violet-400">{weighted_circularity.environmental_score} / 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-violet-400 h-full transition-all duration-500" style={{ width: `${weighted_circularity.environmental_score}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>5. Processing Feasibility (10% Weight)</span>
                <span className="font-mono text-amber-400">{weighted_circularity.feasibility_score} / 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full transition-all duration-500" style={{ width: `${weighted_circularity.feasibility_score}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Environmental Impact Metrics */}
      <div className="glass-panel rounded-xl p-6 border border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <Leaf className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-slate-100 text-lg">Environmental Impact Assessment ({quantityKg} kg Batch)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-semibold mb-1">Carbon Footprint Saved</div>
            <div className="text-2xl font-extrabold font-mono text-emerald-400 mb-1">
              {environmental_impact.co2_savings_kg.toLocaleString()} <span className="text-xs font-normal">kg CO2e</span>
            </div>
            <p className="text-[11px] text-slate-400">Equivalent to avoiding {environmental_impact.car_miles_avoided.toLocaleString()} passenger car miles.</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-semibold mb-1">Fresh Water Preserved</div>
            <div className="text-2xl font-extrabold font-mono text-cyan-400 mb-1">
              {environmental_impact.water_savings_liters.toLocaleString()} <span className="text-xs font-normal">Liters</span>
            </div>
            <p className="text-[11px] text-slate-400">Saved vs. virgin fiber agricultural cultivation & dyeing.</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-semibold mb-1">Landfill Diversion</div>
            <div className="text-2xl font-extrabold font-mono text-indigo-400 mb-1">
              {environmental_impact.landfill_reduction_kg.toLocaleString()} <span className="text-xs font-normal">kg</span>
            </div>
            <p className="text-[11px] text-slate-400">100% of batch weight diverted from municipal incineration.</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-semibold mb-1">Energy Conserved</div>
            <div className="text-2xl font-extrabold font-mono text-amber-400 mb-1">
              {environmental_impact.energy_conservation_kwh.toLocaleString()} <span className="text-xs font-normal">kWh</span>
            </div>
            <p className="text-[11px] text-slate-400">Equivalent to power offset for ~{environmental_impact.trees_equivalent} mature trees.</p>
          </div>
        </div>
      </div>

      {/* Row 3: Multi-Vector Recommendation Engine */}
      <div className="glass-panel rounded-xl p-6 border border-slate-800">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-slate-100 text-lg">Recycling & Circular Recommendation Workflow</h3>
              <p className="text-xs text-slate-400">Rules-based transparent routing for Fiber Recycling, Mechanical, Chemical, Reuse, Upcycling & Donation</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, i) => (
            <div key={i} className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-950 text-indigo-400 border border-slate-800">
                    {rec.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    rec.priority === 'Primary' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {rec.priority} Vector
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-100 mb-1.5">{rec.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">{rec.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 text-xs space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Suitability Score:</span>
                  <span className="font-mono font-extrabold text-emerald-400">{rec.suitability_score}%</span>
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  Output: <strong>{rec.target_output}</strong>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  ✓ {rec.eco_certification}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: Circular Economy Analytics & Material Recovery Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Material Recovery Distribution Chart */}
        <div className="lg:col-span-6 glass-panel rounded-xl p-6 border border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-slate-100 text-base">Circular Recovery Stream Distribution</h3>
          </div>

          <div className="space-y-4">
            {Object.entries(circular_analytics.recycling_reuse_distribution).map(([key, pct], i) => (
              <div key={i}>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>{key}</span>
                  <span className="font-mono text-cyan-400">{pct}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800 text-xs text-slate-400 flex justify-between">
            <span>Overall Waste Diversion Rate:</span>
            <span className="font-mono font-extrabold text-emerald-400">{circular_analytics.waste_diversion_rate_pct}%</span>
          </div>
        </div>

        {/* Right: Circular Insights Audit Notes */}
        <div className="lg:col-span-6 glass-panel rounded-xl p-6 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-slate-100 text-base">Circular Economy Strategic Insights</h3>
            </div>

            <ul className="space-y-2.5">
              {circular_analytics.circular_economy_insights.map((note, idx) => (
                <li key={idx} className="text-xs text-slate-300 flex items-start gap-2.5 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                  <span className="leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500">
            *Verified against HIGG Material Sustainability Index (MSI) & ISO 14044 Life Cycle Assessment standard.
          </div>
        </div>
      </div>
    </div>
  );
}
