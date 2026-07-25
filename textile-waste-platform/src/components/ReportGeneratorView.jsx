import React, { useState } from 'react';
import { FileText, Download, Printer, CheckCircle, QrCode, Shield, Copy, Building2 } from 'lucide-react';
import { generateWasteReport } from '../engine/reportGenerator';

export function ReportGeneratorView({ imageAnalysis, classification, wasteData, recyclability }) {
  const [facilityName, setFacilityName] = useState('Global Textile Sorting Center #04');
  const [inspectorName, setInspectorName] = useState('AI Automated Vision System v2.4');
  const [batchId, setBatchId] = useState('BATCH-2026-0721-099');
  const [copied, setCopied] = useState(false);

  if (!imageAnalysis || !classification || !wasteData || !recyclability) {
    return null;
  }

  const report = generateWasteReport(imageAnalysis, classification, wasteData, recyclability, {
    facilityName,
    inspectorName,
    batchId
  });

  const handlePrint = () => {
    const html = report.exportPrintableHtml();
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
      setTimeout(() => { win.print(); }, 500);
    }
  };

  const handleDownloadJson = () => {
    const jsonStr = report.exportJsonString();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.reportData.metadata.reportId}-AuditReport.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyReportId = () => {
    navigator.clipboard.writeText(report.reportData.metadata.reportId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel rounded-xl p-5 mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-slate-800 gap-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="font-bold text-slate-100 text-lg">Waste Classification Report Generator</h3>
            <p className="text-xs text-slate-400">Generate certified compliance documentation, QR verification codes, and export formats</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadJson}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 border border-slate-700 transition"
          >
            <Download className="w-4 h-4 text-cyan-400" /> Download JSON Audit
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-2 transition shadow-lg shadow-emerald-950/40"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF Report
          </button>
        </div>
      </div>

      {/* Metadata Form & Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Metadata Controls */}
        <div className="lg:col-span-4 bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-400" /> Facility & Audit Parameters
          </h4>

          <div>
            <label className="block text-[11px] text-slate-400 font-semibold mb-1">Facility Name</label>
            <input
              type="text"
              value={facilityName}
              onChange={(e) => setFacilityName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 font-semibold mb-1">Inspector / Vision Engine ID</label>
            <input
              type="text"
              value={inspectorName}
              onChange={(e) => setInspectorName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 font-semibold mb-1">Batch Tracking ID</label>
            <input
              type="text"
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Report Tracking ID:</span>
              <button onClick={copyReportId} className="flex items-center gap-1 text-emerald-400 hover:underline">
                <Copy className="w-3 h-3" /> {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="font-mono text-sm font-bold text-emerald-400 p-2 bg-slate-950 rounded border border-slate-800 text-center">
              {report.reportData.metadata.reportId}
            </div>
          </div>
        </div>

        {/* Right Column: Live Report Preview Card */}
        <div className="lg:col-span-8 bg-slate-900/40 rounded-xl p-5 border border-slate-800/80">
          <div className="flex justify-between items-center pb-3 mb-4 border-b border-slate-800">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Report Certificate Preview</span>
              <h4 className="text-base font-bold text-slate-100">{classification.primaryMaterial}</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-950 text-emerald-400 text-xs font-mono font-semibold rounded-full border border-emerald-800">
                Grade: {wasteData.industrialGrade}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div className="bg-slate-950/60 p-3 rounded border border-slate-800">
              <div className="text-[10px] text-slate-400">Recyclability Index</div>
              <div className="text-lg font-bold font-mono text-cyan-400">{recyclability.recyclabilityIndex} / 100</div>
              <div className="text-[10px] text-slate-400 mt-1">{recyclability.tier.name}</div>
            </div>

            <div className="bg-slate-950/60 p-3 rounded border border-slate-800">
              <div className="text-[10px] text-slate-400">Target Sorting Bin</div>
              <div className="text-xs font-bold text-slate-200 truncate mt-1">{wasteData.suggestedSortingBin}</div>
              <div className="text-[10px] text-emerald-400 mt-1">Optically Verified</div>
            </div>

            <div className="bg-slate-950/60 p-3 rounded border border-slate-800">
              <div className="text-[10px] text-slate-400">Environmental CO2 Offset</div>
              <div className="text-lg font-bold font-mono text-emerald-400">{recyclability.environmentalOffset.co2SavedKg} kg</div>
              <div className="text-[10px] text-slate-400 mt-1">per Metric Ton</div>
            </div>
          </div>

          <div className="bg-slate-950/40 p-3 rounded border border-slate-800 text-xs space-y-1 text-slate-300">
            <div className="font-semibold text-slate-200 mb-1">Standard Compliance Seals:</div>
            <div className="flex flex-wrap gap-2">
              {report.reportData.metadata.standardsCompliance.map((std, i) => (
                <span key={i} className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] rounded border border-slate-700">
                  ✓ {std}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
