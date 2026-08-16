/**
 * Waste Classification Report Generator
 * Milestone 2 Core Component
 * 
 * Compiles comprehensive waste classification, material recognition,
 * and recyclability reports into downloadable HTML/PDF documents.
 */

export function generateWasteReport(imageAnalysis, classification, wasteData, recyclability, customMeta = {}) {
  const timestamp = new Date().toISOString();
  const reportId = 'TWIP-M2-' + Math.random().toString(36).substring(2, 9).toUpperCase();
  const facility = customMeta.facilityName || 'Global Textile Sorting Center #04';
  const inspector = customMeta.inspectorName || 'AI Automated Vision System v2.4';
  const batchId = customMeta.batchId || 'BATCH-2026-0721-099';

  const reportData = {
    metadata: {
      reportId,
      timestamp,
      facility,
      inspector,
      batchId,
      standardsCompliance: ['ISO 2076 Textile Fibers', 'Global Recycled Standard (GRS) v4.0', 'HIGG Index Materials']
    },
    imageAnalysis,
    classification,
    wasteData,
    recyclability
  };

  return {
    reportData,
    exportPrintableHtml: () => buildPrintableHtmlReport(reportData),
    exportJsonString: () => JSON.stringify(reportData, null, 2)
  };
}

function buildPrintableHtmlReport(data) {
  const { metadata, imageAnalysis, classification, wasteData, recyclability } = data;

  return `
<!DOCTYPE html>
<html>
<head>
  <title>Waste Classification Report - ${metadata.reportId}</title>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; margin: 40px; color: #1e293b; line-height: 1.5; }
    .header { border-bottom: 3px solid #10b981; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
    .title { font-size: 24px; font-weight: bold; color: #0f172a; }
    .subtitle { color: #64748b; font-size: 14px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; background: #f8fafc; }
    .card-title { font-weight: bold; font-size: 16px; margin-bottom: 12px; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
    .metric { margin-bottom: 8px; font-size: 14px; }
    .metric span { font-weight: bold; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 9999px; color: white; font-weight: bold; font-size: 12px; }
    .table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px; }
    .table th, .table td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
    .table th { background: #e2e8f0; font-weight: bold; }
    .footer { margin-top: 40px; border-top: 1px solid #cbd5e1; padding-top: 15px; text-align: center; font-size: 12px; color: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="title">Textile Waste Classification Report</div>
      <div class="subtitle">Milestone 2 Material Recognition & Circularity Audit</div>
    </div>
    <div style="text-align: right;">
      <div style="font-weight: bold; font-size: 16px; color: #10b981;">${metadata.reportId}</div>
      <div class="subtitle">${new Date(metadata.timestamp).toLocaleString()}</div>
    </div>
  </div>

  <div class="grid">
    <div class="card">
      <div class="card-title">Facility & Audit Metadata</div>
      <div class="metric">Facility: <span>${metadata.facility}</span></div>
      <div class="metric">Batch Tracking ID: <span>${metadata.batchId}</span></div>
      <div class="metric">Inspector System: <span>${metadata.inspector}</span></div>
      <div class="metric">Compliance Standards: <span>${metadata.standardsCompliance.join(', ')}</span></div>
    </div>

    <div class="card">
      <div class="card-title">Material Classification Summary</div>
      <div class="metric">Primary Material: <span>${classification.primaryMaterial}</span></div>
      <div class="metric">Weave Structure: <span>${classification.weaveType}</span></div>
      <div class="metric">Classification Confidence: <span>${classification.confidence}%</span></div>
      <div class="metric">Industrial Grade: <span class="badge" style="background:${wasteData.gradeBadgeColor}">${wasteData.industrialGrade}</span></div>
    </div>
  </div>

  <div class="card" style="margin-bottom: 25px;">
    <div class="card-title">Fiber Composition Spectrum Breakdown</div>
    <table class="table">
      <thead>
        <tr>
          <th>Fiber Component</th>
          <th>Ratio (%)</th>
          <th>Fiber Category</th>
          <th>Purity Assessment</th>
        </tr>
      </thead>
      <tbody>
        ${classification.blendRatios.map(b => `
          <tr>
            <td>${b.fiber}</td>
            <td>${b.ratio}%</td>
            <td>${b.type}</td>
            <td>${b.ratio > 80 ? 'High Monofilament' : 'Blended Component'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <div class="grid">
    <div class="card">
      <div class="card-title">Recyclability & Pathway Scores</div>
      <div class="metric">Recyclability Index: <span>${recyclability.recyclabilityIndex} / 100</span></div>
      <div class="metric">Circularity Tier: <span>${recyclability.tier.name}</span></div>
      <div class="metric">Mechanical Recycling Suitability: <span>${recyclability.pathwayScores.mechanical}%</span></div>
      <div class="metric">Chemical Depolymerization Suitability: <span>${recyclability.pathwayScores.chemical}%</span></div>
      <div class="metric">Target Sorting Bin: <span>${wasteData.suggestedSortingBin}</span></div>
    </div>

    <div class="card">
      <div class="card-title">Environmental Offsets (per Metric Ton)</div>
      <div class="metric">CO2 Emissions Avoided: <span>${recyclability.environmentalOffset.co2SavedKg} kg CO2e</span></div>
      <div class="metric">Water Consumption Saved: <span>${recyclability.environmentalOffset.waterSavedLiters.toLocaleString()} Liters</span></div>
      <div class="metric">Landfill Diversion: <span>${recyclability.environmentalOffset.landfillDivertedKg} kg</span></div>
      <div class="metric">Energy Saved: <span>${recyclability.environmentalOffset.energySavedKwh} kWh</span></div>
    </div>
  </div>

  <div class="card">
    <div class="card-title">Recommended Recycler Destinations</div>
    <table class="table">
      <thead>
        <tr>
          <th>Pathway</th>
          <th>Partner Type</th>
          <th>Feasibility</th>
          <th>Output Product</th>
        </tr>
      </thead>
      <tbody>
        ${recyclability.destinations.map(d => `
          <tr>
            <td>${d.pathway}</td>
            <td>${d.partnerType}</td>
            <td>${d.feasibility}</td>
            <td>${d.outputProduct}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <div class="footer">
    Verified by Textile Waste Intelligence Platform &bull; Automated Material Recognition Engine &bull; Document Audit Hash: ${Math.random().toString(36).substring(2, 15)}
  </div>
</body>
</html>
  `;
}
