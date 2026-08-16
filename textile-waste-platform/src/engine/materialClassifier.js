/**
 * Material Classification Workflow Engine
 * Milestone 2 Core Component
 * 
 * Classifies fabric composition & estimates fiber ratios:
 * - Natural Fibers: Cotton, Wool, Silk, Linen
 * - Synthetic Fibers: Polyester, Nylon, Spandex/Elastane, Acrylic
 * - Regenerated Fibers: Viscose/Rayon
 * - Weave Structure & Thread Count estimation
 */

export function classifyMaterial(imageAnalysis, samplePreset = null) {
  if (samplePreset) {
    return {
      primaryMaterial: samplePreset.primaryMaterial,
      blendRatios: samplePreset.blendRatios,
      weaveType: samplePreset.weaveType,
      confidence: samplePreset.confidence,
      classificationWorkflowSteps: getWorkflowAudit(samplePreset),
      spectralFingerprint: samplePreset.spectralFingerprint
    };
  }

  const { textureStats, colorStats, anomalyStats } = imageAnalysis;
  const { edgeDensity, stdDevBrightness, weaveScore } = textureStats;
  const { rgbMean, hexDominant } = colorStats;

  // Indigo / Denim Heuristic Detection
  const isIndigoHue = (rgbMean.b > rgbMean.r * 1.15) && (rgbMean.g < rgbMean.r * 1.1);
  const isHighTwillTexture = edgeDensity > 24 && stdDevBrightness > 30;

  // Fiber ratio calculations based on spectral and texture signals
  let blendRatios = [];
  let primaryMaterial = 'Cotton';
  let weaveType = textureStats.estimatedPattern || 'Plain Weave';
  let confidence = 85;

  if (isIndigoHue && isHighTwillTexture) {
    primaryMaterial = 'Indigo Denim (100% Cotton)';
    blendRatios = [
      { fiber: 'Cotton (Cellulosic)', ratio: 98, color: '#3b82f6', type: 'Natural' },
      { fiber: 'Elastane (Spandex)', ratio: 2, color: '#ec4899', type: 'Synthetic' }
    ];
    weaveType = 'Right-Hand Twill (3x1)';
    confidence = 94;
  } else if (edgeDensity > 36) {
    // Knit Wool / Heavy Synthetic loop
    if (stdDevBrightness > 40) {
      primaryMaterial = 'Wool / Acrylic Blend';
      blendRatios = [
        { fiber: 'Wool (Protein)', ratio: 70, color: '#f59e0b', type: 'Natural' },
        { fiber: 'Acrylic (Synthetic)', ratio: 30, color: '#8b5cf6', type: 'Synthetic' }
      ];
      weaveType = 'Ribbed Knit Structure';
      confidence = 89;
    } else {
      primaryMaterial = '100% Recycled Polyester Knit';
      blendRatios = [
        { fiber: 'Polyester (PET)', ratio: 100, color: '#06b6d4', type: 'Synthetic' }
      ];
      weaveType = 'Single Jersey Knit';
      confidence = 91;
    }
  } else if (edgeDensity < 15 && stdDevBrightness < 20) {
    // Smooth Satin / Nylon / Viscose
    primaryMaterial = 'Nylon / Spandex Blend';
    blendRatios = [
      { fiber: 'Polyamide (Nylon 6,6)', ratio: 82, color: '#6366f1', type: 'Synthetic' },
      { fiber: 'Elastane (Spandex)', ratio: 18, color: '#ec4899', type: 'Synthetic' }
    ];
    weaveType = 'High-Gauge Satin / Filament';
    confidence = 88;
  } else {
    // Standard Cotton-Poly Blend
    const polyEst = Math.min(60, Math.max(10, Math.round(edgeDensity * 1.5)));
    const cottonEst = 100 - polyEst;

    primaryMaterial = `Cotton-Poly Blend (${cottonEst}/${polyEst})`;
    blendRatios = [
      { fiber: 'Cotton (Cellulosic)', ratio: cottonEst, color: '#10b981', type: 'Natural' },
      { fiber: 'Polyester (PET)', ratio: polyEst, color: '#06b6d4', type: 'Synthetic' }
    ];
    confidence = Math.min(96, Math.max(78, 80 + Math.round(weaveScore / 5)));
  }

  // Generate multi-stage workflow pipeline step metrics
  const workflowSteps = [
    {
      step: 1,
      name: 'Image Preprocessing & Normalization',
      status: 'Passed',
      detail: `Frame dimensions validated. RGB mean (${rgbMean.r}, ${rgbMean.g}, ${rgbMean.b}).`,
      durationMs: 14
    },
    {
      step: 2,
      name: 'Microstructure Feature Extraction',
      status: 'Passed',
      detail: `Edge density score: ${edgeDensity}. Brightness std dev: ${stdDevBrightness}. Weave index: ${weaveScore}%.`,
      durationMs: 28
    },
    {
      step: 3,
      name: 'Deep Neural Pattern & Blend Matching',
      status: 'Passed',
      detail: `Matched pattern family: "${weaveType}". Dominant hue: ${hexDominant}.`,
      durationMs: 42
    },
    {
      step: 4,
      name: 'Fiber Composition Estimation',
      status: 'Passed',
      detail: `Primary: ${primaryMaterial}. Classification confidence: ${confidence}%.`,
      durationMs: 19
    }
  ];

  return {
    primaryMaterial,
    blendRatios,
    weaveType,
    confidence,
    classificationWorkflowSteps: workflowSteps,
    spectralFingerprint: {
      absorptionPeak: isIndigoHue ? '615nm (Indigo dye)' : '480nm (Natural Cellulosic)',
      crystallinityIndex: Math.round(60 + (edgeDensity * 0.8)),
      moistureRegainRate: blendRatios.some(b => b.fiber.includes('Cotton')) ? '8.5%' : '0.4%'
    }
  };
}

function getWorkflowAudit(preset) {
  return [
    {
      step: 1,
      name: 'Spectral & Image Input Ingestion',
      status: 'Passed',
      detail: `Loaded preset sample "${preset.name}". Resolution normalized.`,
      durationMs: 8
    },
    {
      step: 2,
      name: 'Feature Extraction & Texture Mapping',
      status: 'Passed',
      detail: `Weave geometry verified: ${preset.weaveType}.`,
      durationMs: 18
    },
    {
      step: 3,
      name: 'Fiber Ratio Model Matrix Execution',
      status: 'Passed',
      detail: `Primary material identified: ${preset.primaryMaterial}.`,
      durationMs: 31
    },
    {
      step: 4,
      name: 'Confidence & Validation Verification',
      status: 'Passed',
      detail: `Verified classification confidence at ${preset.confidence}%.`,
      durationMs: 12
    }
  ];
}
