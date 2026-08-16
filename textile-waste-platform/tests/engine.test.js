/**
 * Automated Unit Test Suite for Milestone 2 Engine Core
 * Tests image analysis calculations, material classification algorithms,
 * waste grading rules, recyclability index formulas, and report generation.
 */

import { classifyMaterial } from '../src/engine/materialClassifier.js';
import { categorizeWaste } from '../src/engine/wasteCategorizer.js';
import { assessRecyclability } from '../src/engine/recyclabilityAssessor.js';
import { generateWasteReport } from '../src/engine/reportGenerator.js';

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`  ✕ FAIL: ${message}`);
  }
}

console.log('\n==================================================');
console.log('  MILESTONE 2: ENGINE VERIFICATION SUITE');
console.log('==================================================\n');

// Mock Image Analysis Signal
const mockImageAnalysis = {
  dimensions: { width: 600, height: 400 },
  colorStats: {
    rgbMean: { r: 35, g: 65, b: 140 },
    hexDominant: '#23418c',
    rHistogram: new Array(16).fill(5),
    gHistogram: new Array(16).fill(5),
    bHistogram: new Array(16).fill(5),
    hueSpectrum: new Array(12).fill(8)
  },
  textureStats: {
    edgeDensity: 29.5,
    stdDevBrightness: 34.2,
    weaveScore: 84,
    fiberGranularity: 57,
    estimatedPattern: 'Twill / Denim Weave'
  },
  anomalyStats: {
    contaminationScore: 10,
    hasMetallicGlint: false,
    hasHighContrastDefects: false
  }
};

// 1. Test Material Classifier
console.log('Test Suite 1: Material Recognition & Classification');
const classification = classifyMaterial(mockImageAnalysis);
assert(classification.primaryMaterial.includes('Indigo Denim') || classification.primaryMaterial.includes('Cotton'), 'Correctly identified cotton/denim material family');
assert(classification.blendRatios.length >= 1, 'Extracted fiber blend ratio array');
assert(classification.confidence > 70, 'Calculated classification confidence > 70%');
assert(classification.classificationWorkflowSteps.length === 4, 'Generated 4-stage classification workflow audit steps');

// 2. Test Waste Categorizer
console.log('\nTest Suite 2: Waste Categorization & Industrial Grading');
const wasteData = categorizeWaste(mockImageAnalysis, classification);
assert(wasteData.industrialGrade.length > 0, 'Assigned industrial sorting grade badge');
assert(wasteData.sortabilityScore > 50, 'Computed optical sortability score');
assert(wasteData.suggestedSortingBin.includes('Bin'), 'Designated industrial sorting bin');

// 3. Test Recyclability Assessor
console.log('\nTest Suite 3: Recyclability & Circularity Scoring');
const recyclability = assessRecyclability(classification, wasteData);
assert(recyclability.recyclabilityIndex >= 0 && recyclability.recyclabilityIndex <= 100, 'Recyclability index bounded in [0, 100]');
assert(recyclability.pathwayScores.mechanical > 0, 'Calculated mechanical spinning pathway score');
assert(recyclability.pathwayScores.chemical > 0, 'Calculated chemical depolymerization pathway score');
assert(recyclability.environmentalOffset.co2SavedKg > 0, 'Computed CO2 savings per metric ton');
assert(recyclability.destinations.length >= 1, 'Provided circular recycler destination recommendations');

// 4. Test Report Generator
console.log('\nTest Suite 4: Waste Classification Report Generation');
const report = generateWasteReport(mockImageAnalysis, classification, wasteData, recyclability);
assert(report.reportData.metadata.reportId.startsWith('TWIP-M2-'), 'Generated formatted tracking ID');
const htmlReport = report.exportPrintableHtml();
assert(htmlReport.includes('Textile Waste Classification Report'), 'Exported valid HTML report markup');
const jsonStr = report.exportJsonString();
assert(JSON.parse(jsonStr).metadata.reportId !== undefined, 'Exported valid JSON audit string');

console.log('\n==================================================');
console.log(`  VERIFICATION RESULTS: ${passedTests} / ${totalTests} TESTS PASSED`);
console.log('==================================================\n');

if (passedTests !== totalTests) {
  process.exit(1);
}
