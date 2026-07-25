/**
 * Recyclability Assessment Engine
 * Milestone 2 Core Component
 * 
 * Computes recyclability index, circular economy potential,
 * recycling pathway scores, and environmental offset calculations.
 */

export function assessRecyclability(classification, wasteData) {
  const { blendRatios, primaryMaterial } = classification;
  const { purityRating, sortabilityScore } = wasteData;

  // 1. Calculate Pathway Scores
  const naturalBlend = blendRatios.find(b => b.type === 'Natural');
  const syntheticBlend = blendRatios.find(b => b.type === 'Synthetic');
  const naturalRatio = naturalBlend ? naturalBlend.ratio : 0;
  const syntheticRatio = syntheticBlend ? syntheticBlend.ratio : 0;

  // Mechanical Recycling suitability: high for long pure fibers, lower for complex mixed blends or high elastane
  let mechanicalScore = Math.round(purityRating * 0.7 + sortabilityScore * 0.3);
  if (blendRatios.some(b => b.fiber.includes('Elastane') && b.ratio > 5)) {
    mechanicalScore -= 20;
  }
  mechanicalScore = Math.max(10, Math.min(99, mechanicalScore));

  // Chemical Recycling suitability: high for pure mono-polymers (Cotton chemical pulping, PET depolymerization)
  let chemicalScore = 75;
  if (naturalRatio >= 90 || syntheticRatio >= 90) {
    chemicalScore = 96;
  } else if (Math.abs(naturalRatio - syntheticRatio) < 20) {
    chemicalScore = 84; // Dual-stream separation process (e.g. Infinited Fiber / BlockTexx)
  }

  // Thermal Recovery score (Waste-to-Energy high calorific value for synthetics)
  const thermalScore = Math.round(50 + (syntheticRatio * 0.45));

  // Overall Recyclability Index (Weighted composite)
  const recyclabilityIndex = Math.round(
    (mechanicalScore * 0.45) + (chemicalScore * 0.45) + (sortabilityScore * 0.10)
  );

  // 2. Circularity & Environmental Impact Metrics (per Metric Ton of Textile Waste)
  const co2SavedKg = Math.round((naturalRatio * 14.5) + (syntheticRatio * 8.2)); // kg CO2e saved vs virgin fiber production
  const waterSavedLiters = Math.round((naturalRatio * 9800) + (syntheticRatio * 1200)); // Liters saved
  const landfillDivertedKg = 1000; // 1 ton = 1000 kg diverted
  const energySavedKwh = Math.round((naturalRatio * 3200) + (syntheticRatio * 5600));

  // 3. Recommended Recycler Destinations
  const destinations = [];

  if (naturalRatio >= 90) {
    destinations.push({
      pathway: 'Mechanical Open-End Spinning',
      partnerType: 'Textile-to-Textile Spinning Mill',
      feasibility: 'High (98%)',
      outputProduct: 'Ne 20/1 Recycled Cotton Yarn',
      ecoBadge: 'GRS Certified (Global Recycled Standard)'
    });
    destinations.push({
      pathway: 'Cellulosic Solvent Dissolution',
      partnerType: 'Chemical Pulping Plant (Circulose / Infinna)',
      feasibility: 'Optimal (95%)',
      outputProduct: 'Dissolving Wood Pulp / Viscose Staple Fiber',
      ecoBadge: 'Cradle-to-Cradle Platinum'
    });
  } else if (syntheticRatio >= 90) {
    destinations.push({
      pathway: 'Glycolysis / Glycolic Depolymerization',
      partnerType: 'Chemical Polymer Recycler',
      feasibility: 'High (94%)',
      outputProduct: 'rPET Resin Pellets / Virgin-Quality Fiber',
      ecoBadge: 'ISO 14040 LCA Verified'
    });
  } else {
    destinations.push({
      pathway: 'Hydrothermal Blend Separation',
      partnerType: 'Advanced Chemical Separation Facility',
      feasibility: 'Medium (82%)',
      outputProduct: 'Recovered PET Monomer & Cotton Cellulose Powder',
      ecoBadge: 'Zero-Waste Landfill Certification'
    });
    destinations.push({
      pathway: 'Thermo-Mechanical Garnetting',
      partnerType: 'Automotive & Building Shoddy Manufacturer',
      feasibility: 'High (92%)',
      outputProduct: 'Acoustic Insulation & Felt Padding',
      ecoBadge: 'Industrial Symbiosis Standard'
    });
  }

  return {
    recyclabilityIndex,
    tier: getRecyclabilityTier(recyclabilityIndex),
    pathwayScores: {
      mechanical: mechanicalScore,
      chemical: chemicalScore,
      thermal: thermalScore,
      shoddyDowncycling: Math.min(99, mechanicalScore + 15)
    },
    environmentalOffset: {
      co2SavedKg,
      waterSavedLiters,
      landfillDivertedKg,
      energySavedKwh
    },
    destinations
  };
}

function getRecyclabilityTier(score) {
  if (score >= 90) return { name: 'Tier 1 - Circular Prime', color: '#10b981', badge: 'High Circularity' };
  if (score >= 75) return { name: 'Tier 2 - Highly Recyclable', color: '#06b6d4', badge: 'Standard Circularity' };
  if (score >= 50) return { name: 'Tier 3 - Downcyclable', color: '#f59e0b', badge: 'Cascaded Use' };
  return { name: 'Tier 4 - Energy Recovery Only', color: '#ef4444', badge: 'Low Circularity' };
}
