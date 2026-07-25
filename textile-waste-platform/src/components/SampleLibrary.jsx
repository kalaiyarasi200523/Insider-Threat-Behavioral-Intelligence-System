import React from 'react';
import { Layers, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

export const SAMPLE_TEXTILES = [
  {
    id: 'sample-denim',
    name: '100% Indigo Cotton Denim',
    category: 'Post-Consumer Apparel',
    primaryMaterial: 'Indigo Denim (100% Cotton)',
    blendRatios: [
      { fiber: 'Cotton (Cellulosic)', ratio: 98, color: '#3b82f6', type: 'Natural' },
      { fiber: 'Elastane (Spandex)', ratio: 2, color: '#ec4899', type: 'Synthetic' }
    ],
    weaveType: 'Right-Hand Twill (3x1)',
    confidence: 96,
    svgBg: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #172554 100%)',
    texturePattern: 'twill',
    spectralFingerprint: {
      absorptionPeak: '615nm (Indigo dye)',
      crystallinityIndex: 82,
      moistureRegainRate: '8.5%'
    }
  },
  {
    id: 'sample-poly-cotton',
    name: '60/40 Poly-Cotton Workwear Scrap',
    category: 'Pre-Consumer Cutting Scrap',
    primaryMaterial: 'Cotton-Poly Blend (60/40)',
    blendRatios: [
      { fiber: 'Cotton (Cellulosic)', ratio: 60, color: '#10b981', type: 'Natural' },
      { fiber: 'Polyester (PET)', ratio: 40, color: '#06b6d4', type: 'Synthetic' }
    ],
    weaveType: 'Plain Weave 2x2',
    confidence: 92,
    svgBg: 'linear-gradient(135deg, #065f46 0%, #0d9488 50%, #115e59 100%)',
    texturePattern: 'plain',
    spectralFingerprint: {
      absorptionPeak: '520nm (Reactive Green)',
      crystallinityIndex: 74,
      moistureRegainRate: '4.8%'
    }
  },
  {
    id: 'sample-wool',
    name: 'Heavy Ribbed Wool Knitwear',
    category: 'Post-Consumer Knitwear',
    primaryMaterial: 'Wool / Acrylic Blend',
    blendRatios: [
      { fiber: 'Wool (Protein)', ratio: 70, color: '#f59e0b', type: 'Natural' },
      { fiber: 'Acrylic (Synthetic)', ratio: 30, color: '#8b5cf6', type: 'Synthetic' }
    ],
    weaveType: 'Ribbed Knit Structure',
    confidence: 89,
    svgBg: 'linear-gradient(135deg, #78350f 0%, #b45309 50%, #451a03 100%)',
    texturePattern: 'knit',
    spectralFingerprint: {
      absorptionPeak: '280nm (Keratin Protein)',
      crystallinityIndex: 65,
      moistureRegainRate: '14.0%'
    }
  },
  {
    id: 'sample-nylon',
    name: 'High-Tenacity Nylon Technical Roll',
    category: 'Industrial Technical Fabric',
    primaryMaterial: 'Nylon / Spandex Blend',
    blendRatios: [
      { fiber: 'Polyamide (Nylon 6,6)', ratio: 85, color: '#6366f1', type: 'Synthetic' },
      { fiber: 'Elastane (Spandex)', ratio: 15, color: '#ec4899', type: 'Synthetic' }
    ],
    weaveType: 'High-Gauge Filament Satin',
    confidence: 94,
    svgBg: 'linear-gradient(135deg, #312e81 0%, #4338ca 50%, #1e1b4b 100%)',
    texturePattern: 'satin',
    spectralFingerprint: {
      absorptionPeak: '340nm (Polyamide Amide Link)',
      crystallinityIndex: 88,
      moistureRegainRate: '4.2%'
    }
  },
  {
    id: 'sample-contaminated',
    name: 'Hardware Contaminated Garment Scrap',
    category: 'Hardware Contaminated Waste',
    primaryMaterial: 'Mixed Garment Scrap w/ Metallic Zipper',
    blendRatios: [
      { fiber: 'Cotton (Cellulosic)', ratio: 50, color: '#10b981', type: 'Natural' },
      { fiber: 'Polyester (PET)', ratio: 35, color: '#06b6d4', type: 'Synthetic' },
      { fiber: 'Metallic Trim Anomaly', ratio: 15, color: '#ef4444', type: 'Hardware' }
    ],
    weaveType: 'Mixed Construction w/ Zipper Anomaly',
    confidence: 84,
    svgBg: 'linear-gradient(135deg, #881337 0%, #be123c 50%, #4c0519 100%)',
    texturePattern: 'anomaly',
    spectralFingerprint: {
      absorptionPeak: 'Reflective Specular Glint (Metal)',
      crystallinityIndex: 45,
      moistureRegainRate: '5.0%'
    }
  }
];

export function SampleLibrary({ selectedSample, onSelectSample }) {
  return (
    <div className="glass-panel rounded-xl p-5 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-slate-100 text-lg">Pre-Loaded Textile Benchmark Library</h3>
        </div>
        <span className="text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
          5 Verified Samples
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {SAMPLE_TEXTILES.map((sample) => {
          const isSelected = selectedSample?.id === sample.id;
          return (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className={`text-left p-3.5 rounded-lg border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-950/30 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/50'
              }`}
            >
              <div>
                <div
                  className="w-full h-20 rounded-md mb-2.5 relative overflow-hidden border border-white/10 flex items-center justify-center"
                  style={{ background: sample.svgBg }}
                >
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]"></div>
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 bg-emerald-500 text-slate-950 p-0.5 rounded-full">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-slate-950/60 rounded text-slate-200 border border-white/10 backdrop-blur-sm">
                    {sample.weaveType.split(' ')[0]}
                  </span>
                </div>
                <h4 className="font-semibold text-xs text-slate-200 line-clamp-1 mb-1">{sample.name}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-1 mb-2">{sample.category}</p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800/80 pt-2">
                <span>Confidence:</span>
                <span className="font-mono text-emerald-400 font-semibold">{sample.confidence}%</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
