/**
 * Sustainability Intelligence & Recommendation Engine
 * Milestone 3 Core Frontend Engine
 * 
 * Interacts with FastAPI backend (`/api/sustainability/...`)
 * and contains client-side fallback calculation logic to ensure
 * zero downtime when running standalone or connected to FastAPI.
 */

const BACKEND_API_BASE = 'http://localhost:8000/api';

export async function fetchSustainabilityDashboard(assessmentInput) {
  try {
    const response = await fetch(`${BACKEND_API_BASE}/sustainability/analysis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formatPayloadForBackend(assessmentInput))
    });

    if (response.ok) {
      const data = await response.json();
      return { ...data, isLiveBackend: true };
    }
  } catch (err) {
    console.warn('FastAPI backend offline or unreachable. Using Client-Side Engine Fallback.', err);
  }

  // Fallback to client-side computation
  return computeSustainabilityClientSide(assessmentInput);
}

function formatPayloadForBackend(input) {
  return {
    material_type: input.primaryMaterial || input.material_type || 'Cotton-Poly Blend',
    blend_ratios: (input.blendRatios || input.blend_ratios || []).map(b => ({
      fiber: b.fiber,
      ratio: b.ratio,
      type: b.type,
      color: b.color || '#10b981'
    })),
    weave_type: input.weaveType || input.weave_type || 'Plain Weave',
    condition: input.condition || 'Good',
    quantity_kg: input.quantity_kg || input.quantityKg || 1000.0,
    recyclability_index: input.recyclabilityIndex || input.recyclability_index || 85.0,
    contamination_score: input.contaminationScore || input.contamination_score || 10.0,
    waste_category: input.wasteCategory || input.waste_category || 'Pre-Consumer Cutting Scrap',
    industrial_grade: input.industrialGrade || input.industrial_grade || 'Grade B'
  };
}

export function computeSustainabilityClientSide(input) {
  const payload = formatPayloadForBackend(input);
  const qtyTons = payload.quantity_kg / 1000.0;

  // 1. Weighted Circularity Score Model (Prompt Exact Weights)
  const recyclabilityScore = Math.min(100, Math.max(0, payload.recyclability_index));
  
  const conditionMap = { Excellent: 95, Good: 80, Fair: 60, Poor: 40, Contaminated: 20 };
  const conditionScore = conditionMap[payload.condition] || 75;

  let reuseScore = conditionScore * 0.7 + (100 - payload.contamination_score) * 0.3;
  if (payload.condition === 'Contaminated' || payload.contamination_score > 40) {
    reuseScore *= 0.4;
  }
  reuseScore = Math.min(100, Math.max(0, reuseScore));

  const hasNatural = payload.blend_ratios.some(b => b.type?.toLowerCase() === 'natural');
  const environmentalScore = Math.min(100, (hasNatural ? 85 : 70) * 0.6 + recyclabilityScore * 0.4);

  const feasibilityScore = Math.max(10, Math.min(100, 95 - payload.contamination_score * 0.8));

  // Weighted total: Recyclability 35%, Condition 20%, Reuse 20%, Env 15%, Feasibility 10%
  const weightedTotal = Number((
    (recyclabilityScore * 0.35) +
    (conditionScore * 0.20) +
    (reuseScore * 0.20) +
    (environmentalScore * 0.15) +
    (feasibilityScore * 0.10)
  ).toFixed(1));

  let category = 'Moderate Recovery Potential';
  if (weightedTotal >= 85) category = 'Excellent Recovery Potential';
  else if (weightedTotal >= 70) category = 'High Recovery Potential';
  else if (weightedTotal >= 55) category = 'Moderate Recovery Potential';
  else if (weightedTotal >= 40) category = 'Limited Recovery Potential';
  else category = 'Disposal Recommended';

  const weightedCircularity = {
    recyclability_score: Number(recyclabilityScore.toFixed(1)),
    condition_score: Number(conditionScore.toFixed(1)),
    reuse_score: Number(reuseScore.toFixed(1)),
    environmental_score: Number(environmentalScore.toFixed(1)),
    feasibility_score: Number(feasibilityScore.toFixed(1)),
    weighted_total: weightedTotal,
    category
  };

  // 2. Environmental Impact Calculations
  let naturalPct = payload.blend_ratios.filter(b => b.type?.toLowerCase() === 'natural').reduce((sum, b) => sum + b.ratio, 0) / 100.0;
  let syntheticPct = payload.blend_ratios.filter(b => b.type?.toLowerCase() === 'synthetic').reduce((sum, b) => sum + b.ratio, 0) / 100.0;
  if (naturalPct === 0 && syntheticPct === 0) { naturalPct = 0.5; syntheticPct = 0.5; }

  const co2Total = Number(((naturalPct * 14500 + syntheticPct * 8200) * qtyTons).toFixed(1));
  const waterTotal = Number(((naturalPct * 980000 + syntheticPct * 120000) * qtyTons).toFixed(1));
  const landfillTotal = Number((1000 * qtyTons).toFixed(1));
  const energyTotal = Number(((naturalPct * 3200 + syntheticPct * 5600) * qtyTons).toFixed(1));

  const environmentalImpact = {
    co2_savings_kg: co2Total,
    water_savings_liters: waterTotal,
    landfill_reduction_kg: landfillTotal,
    energy_conservation_kwh: energyTotal,
    trees_equivalent: Number((co2Total / 21.8).toFixed(1)),
    car_miles_avoided: Number((co2Total * 2.5).toFixed(1))
  };

  // 3. Multi-Vector Recommendation Engine
  const recommendations = [];
  if (['Excellent', 'Good'].includes(payload.condition) && payload.contamination_score < 15) {
    recommendations.push({
      category: 'Fabric Reuse',
      title: 'Garment & Fabric Re-Commerce Routing',
      description: 'High-integrity textile suitable for direct secondary market reuse, vintage re-commerce, or industrial rag redistribution without fiber destruction.',
      suitability_score: payload.condition === 'Excellent' ? 95 : 85,
      priority: 'Primary',
      target_output: 'Wearable Garment / Reusable Fabric Yardage',
      eco_certification: 'Ellen MacArthur Circular Fashion Standard'
    });
    recommendations.push({
      category: 'Donation',
      title: 'Community & NGO Redistribution Stream',
      description: 'Direct sorting and routing to charitable donation partners and social enterprise textile banks.',
      suitability_score: 90,
      priority: 'Secondary',
      target_output: 'Sorted Apparel for Community Benefit',
      eco_certification: 'Zero Waste Europe Certified'
    });
  }

  if (['Good', 'Fair'].includes(payload.condition) && payload.contamination_score < 30) {
    recommendations.push({
      category: 'Upcycling',
      title: 'Design-Led Value-Add Re-Manufacturing',
      description: 'Transform garment offcuts and deadstock fabric into high-value accessories, tote bags, upholstery panels, or patchwork fashion items.',
      suitability_score: 82,
      priority: 'Secondary',
      target_output: 'Upcycled Accessories & Upholstery',
      eco_certification: 'Upcycled Certified™ Standard'
    });
  }

  const mechScore = Number(Math.min(98, Math.max(20, recyclabilityScore * 0.7 + conditionScore * 0.3 - payload.contamination_score * 0.4)).toFixed(1));
  recommendations.push({
    category: 'Mechanical Recycling',
    title: 'Open-End Mechanical Fiber Pulling & Garnetting',
    description: 'Shredding and carding fibers to produce short-staple spun yarn for new apparel, denim jeans, woven blankets, or acoustic insulation.',
    suitability_score: mechScore,
    priority: mechScore >= 80 ? 'Primary' : 'Secondary',
    target_output: 'Ne 20/1 Recycled Open-End Spun Yarn',
    eco_certification: 'Global Recycled Standard (GRS) v4.0'
  });

  const chemScore = (payload.material_type.includes('Cotton') || payload.material_type.includes('Poly')) && payload.contamination_score < 25 ? 92 : 75;
  recommendations.push({
    category: 'Chemical Recycling',
    title: 'Solvent Dissolution & Polymer Depolymerization',
    description: 'Advanced chemical pulping for cellulosic fibers (Circulose/Lyocell) or glycolysis depolymerization for rPET monofilaments.',
    suitability_score: chemScore,
    priority: chemScore > mechScore ? 'Primary' : 'Secondary',
    target_output: 'Virgin-Quality Dissolving Pulp & rPET Pellets',
    eco_certification: 'ISCC PLUS Circular Economy Certification'
  });

  const indScore = payload.contamination_score >= 30 || payload.condition === 'Poor' ? 88 : 65;
  recommendations.push({
    category: 'Industrial Recovery',
    title: 'Thermo-Mechanical Acoustic & Thermal Insulation',
    description: 'Downcycling low-grade or hardware-contaminated scrap into automotive acoustic padding, construction insulation batts, or geotextiles.',
    suitability_score: indScore,
    priority: payload.contamination_score >= 30 ? 'Primary' : 'Alternative',
    target_output: 'Automotive Underlayment & Thermal Batts',
    eco_certification: 'Industrial Symbiosis Standard'
  });

  recommendations.sort((a, b) => b.suitability_score - a.suitability_score);

  // 4. Circular Economy Analytics
  const diversionRate = Number(Math.max(10, Math.min(99, 100 - payload.contamination_score * 0.7)).toFixed(1));
  
  let dist = { 'Direct Reuse': 10, 'Mechanical Recycling': 30, 'Chemical Recycling': 40, 'Downcycling': 20 };
  if (category === 'Excellent Recovery Potential') dist = { 'Direct Reuse': 40, 'Mechanical Recycling': 35, 'Chemical Recycling': 20, 'Downcycling': 5 };
  else if (category === 'High Recovery Potential') dist = { 'Direct Reuse': 20, 'Mechanical Recycling': 45, 'Chemical Recycling': 25, 'Downcycling': 10 };

  const circularAnalytics = {
    recovery_potential_pct: weightedTotal,
    waste_diversion_rate_pct: diversionRate,
    recycling_reuse_distribution: dist,
    circular_economy_insights: [
      `Material stream achieves '${category}' with a weighted circularity score of ${weightedTotal}/100.`,
      `Estimated waste diversion rate is ${diversionRate}%, preventing landfill disposal for ${(payload.quantity_kg * (diversionRate/100)).toFixed(1)} kg of material.`,
      `Primary circular vector recommended: ${dist['Direct Reuse'] > 25 ? 'Direct Reuse / Upcycling' : 'Closed-Loop Chemical/Mechanical Fiber Spinning'}`,
      `Contamination index at ${payload.contamination_score}% requires automated optical sorting prior to chemical pulping.`
    ]
  };

  return {
    success: true,
    isLiveBackend: false,
    input_summary: payload,
    weighted_circularity: weightedCircularity,
    environmental_impact: environmentalImpact,
    recommendations,
    circular_analytics: circularAnalytics,
    benchmark_comparison: {
      industry_average_circularity: 58.4,
      platform_batch_circularity: weightedTotal,
      performance_delta_pct: Number((weightedTotal - 58.4).toFixed(1)),
      higg_msi_sustainability_index: Number(Math.min(100, weightedTotal * 1.05).toFixed(1))
    }
  };
}
