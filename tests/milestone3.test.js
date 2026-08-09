/**
 * Automated Unit Test Suite for Milestone 3 JS Engine
 * Validates weighted circularity score calculations, environmental impact math,
 * and recommendation routing on client-side JS engine.
 */

import { computeSustainabilityClientSide } from '../src/engine/sustainabilityEngine.js';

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
console.log('  MILESTONE 3: SUSTAINABILITY ENGINE VERIFICATION');
console.log('==================================================\n');

// Mock Textile Input
const mockInput = {
  primaryMaterial: 'Indigo Denim (100% Cotton)',
  blendRatios: [{ fiber: 'Cotton', ratio: 98, type: 'Natural' }],
  weaveType: 'Right-Hand Twill (3x1)',
  condition: 'Excellent',
  quantity_kg: 1000,
  recyclabilityIndex: 95,
  contaminationScore: 5,
  wasteCategory: 'Post-Consumer Apparel',
  industrialGrade: 'Grade A+'
};

// 1. Test Weighted Circularity Score Model
console.log('Test Suite 1: Weighted Circularity Score Model');
const result = computeSustainabilityClientSide(mockInput);
assert(result.weighted_circularity.weighted_total >= 85, 'Calculated weighted circularity total score >= 85');
assert(result.weighted_circularity.category === 'Excellent Recovery Potential', 'Assigned category "Excellent Recovery Potential"');
assert(result.weighted_circularity.recyclability_score === 95, 'Material Recyclability score (35% weight) = 95');

// 2. Test Environmental Impact Assessment
console.log('\nTest Suite 2: Environmental Impact Assessment Math');
const impact = result.environmental_impact;
assert(impact.co2_savings_kg > 10000, 'Calculated CO2 savings for 1 Metric Ton > 10,000 kg CO2e');
assert(impact.water_savings_liters > 500000, 'Calculated fresh water savings > 500,000 Liters');
assert(impact.landfill_reduction_kg === 1000, 'Landfill diversion = 1000 kg (100% of batch weight)');
assert(impact.trees_equivalent > 0, 'Calculated mature trees absorption equivalent');

// 3. Test Recommendation Engine Routing
console.log('\nTest Suite 3: Recommendation Engine Routing');
const recs = result.recommendations;
assert(recs.length >= 4, 'Generated at least 4 circular recommendation options');
const categories = recs.map(r => r.category);
assert(categories.includes('Fabric Reuse'), 'Includes Fabric Reuse recommendation for Excellent condition');
assert(categories.includes('Mechanical Recycling'), 'Includes Mechanical Recycling recommendation');
assert(categories.includes('Chemical Recycling'), 'Includes Chemical Recycling recommendation');
assert(recs[0].priority === 'Primary', 'Top recommendation flagged as Primary vector');

// 4. Test Circular Analytics & Benchmarking
console.log('\nTest Suite 4: Circular Economy Analytics & Benchmarking');
const analytics = result.circular_analytics;
assert(analytics.waste_diversion_rate_pct > 80, 'Calculated waste diversion rate > 80%');
assert(result.benchmark_comparison.industry_average_circularity === 58.4, 'Compares against industry benchmark 58.4');
assert(result.benchmark_comparison.performance_delta_pct > 0, 'Positive performance delta above industry average');

console.log('\n==================================================');
console.log(`  VERIFICATION RESULTS: ${passedTests} / ${totalTests} TESTS PASSED`);
console.log('==================================================\n');

if (passedTests !== totalTests) {
  process.exit(1);
}
