/**
 * Waste Categorization Models & Workflows
 * Milestone 2 Core Component
 * 
 * Evaluates waste category, industrial sorting grade, defect density,
 * and compliance parameters for industrial textile sorting mills.
 */

export function categorizeWaste(imageAnalysis, classification, customCategory = null) {
  const { anomalyStats } = imageAnalysis;
  const { blendRatios, primaryMaterial } = classification;

  // 1. Waste Category Determination
  let wasteCategory = customCategory || 'Pre-Consumer Cutting Scrap';
  let categoryDescription = 'Clean, un-worn production offcuts directly from garment manufacturing factories.';

  if (anomalyStats.hasMetallicGlint || anomalyStats.contaminationScore > 40) {
    wasteCategory = 'Hardware Contaminated Waste';
    categoryDescription = 'Scrap containing zippers, metal snaps, plastic buttons, or heavy structural trims requiring manual dismounting.';
  } else if (primaryMaterial.includes('Denim')) {
    wasteCategory = 'Post-Consumer Apparel (Denim)';
    categoryDescription = 'Post-consumer indigo jeans scrap requiring optical sorting and hardware removal.';
  } else if (primaryMaterial.includes('Wool')) {
    wasteCategory = 'Post-Consumer Knitwear';
    categoryDescription = 'Sorted wool/acrylic garments suitable for fiber pulling and shredding (shoddy).';
  } else if (primaryMaterial.includes('Nylon')) {
    wasteCategory = 'Industrial Technical Fabric Roll';
    categoryDescription = 'High-tenacity synthetic filament roll offcuts suitable for chemical depolymerization.';
  }

  // 2. Industrial Sorting Grade Calculation (Grade A to F)
  let grade = 'Grade B';
  let gradeBadgeColor = '#06b6d4';
  let gradeSummary = 'Mechanically recyclable blended textile waste.';
  let purityRating = 85;

  const naturalBlend = blendRatios.find(b => b.type === 'Natural');
  const syntheticBlend = blendRatios.find(b => b.type === 'Synthetic');
  const naturalRatio = naturalBlend ? naturalBlend.ratio : 0;
  const syntheticRatio = syntheticBlend ? syntheticBlend.ratio : 0;

  if (anomalyStats.contaminationScore > 50) {
    grade = 'Grade D';
    gradeBadgeColor = '#f59e0b';
    gradeSummary = 'High contamination level (hardware/trims). Pre-treatment & dismantling required.';
    purityRating = 45;
  } else if (naturalRatio >= 95) {
    grade = 'Grade A+ (Premium Mono-Material)';
    gradeBadgeColor = '#10b981';
    gradeSummary = '100% pure cellulosic/natural fiber. Top tier for mechanical & chemical recycling.';
    purityRating = 98;
  } else if (syntheticRatio >= 95) {
    grade = 'Grade A (Pure Synthetic)';
    gradeBadgeColor = '#3b82f6';
    gradeSummary = 'Pure synthetic polymer stream suitable for direct rPET melt spinning.';
    purityRating = 96;
  } else if (naturalRatio >= 50 && syntheticRatio <= 50) {
    grade = 'Grade B (Balanced Blend)';
    gradeBadgeColor = '#06b6d4';
    gradeSummary = 'Standard poly-cotton blend. Optimal candidate for thermo-mechanical or chemical pulping.';
    purityRating = 78;
  } else {
    grade = 'Grade C (Complex Multi-Blend)';
    gradeBadgeColor = '#8b5cf6';
    gradeSummary = 'Complex multi-fiber composite. Chemical separation or insulation downcycling candidate.';
    purityRating = 62;
  }

  // 3. Defect & Sorting Warnings
  const sortingWarnings = [];
  if (anomalyStats.contaminationScore > 20) {
    sortingWarnings.push('Visual contrast anomaly detected: Check for dyes, printing ink, or oil stains.');
  }
  if (anomalyStats.hasMetallicGlint) {
    sortingWarnings.push('Metallic reflector / zipper detected: Pass through magnetic metal separator.');
  }
  if (blendRatios.some(b => b.fiber.includes('Elastane') && b.ratio > 5)) {
    sortingWarnings.push('Elastane content exceeds 5%: High stretch fiber may wrap in mechanical carding drums.');
  }
  if (sortingWarnings.length === 0) {
    sortingWarnings.push('No severe sorting impediments detected. Ready for automated optical sorting.');
  }

  return {
    wasteCategory,
    categoryDescription,
    industrialGrade: grade,
    gradeBadgeColor,
    gradeSummary,
    purityRating,
    sortingWarnings,
    sortabilityScore: Math.max(20, 100 - anomalyStats.contaminationScore),
    suggestedSortingBin: getSortingBin(wasteCategory, grade)
  };
}

function getSortingBin(category, grade) {
  if (grade.includes('Grade A+')) return 'Bin #101 - Pure Cellulosic (Cotton/Linen)';
  if (grade.includes('Grade A')) return 'Bin #204 - Monofilament Polyester (rPET)';
  if (category.includes('Denim')) return 'Bin #302 - Post-Consumer Indigo Denim';
  if (category.includes('Hardware')) return 'Bin #99 - Pre-Treatment & Hardware Dismantling';
  return 'Bin #405 - Poly-Cotton Mixed Blends';
}
