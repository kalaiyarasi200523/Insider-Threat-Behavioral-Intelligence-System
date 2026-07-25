/**
 * Textile Image Analysis Engine
 * Milestone 2 Core Component
 * 
 * Performs computer vision analysis on image data:
 * - Color Spectrum & HSL Histogram extraction
 * - Texture Granularity & Weave Density analysis (Sobel Edge Filter)
 * - Anomaly & Contamination detection (Hardware, stains, contrast spikes)
 * - Microstructure metric scoring
 */

export function analyzeCanvasImageData(canvas, cropRegion = null) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  if (width === 0 || height === 0) {
    return getEmptyMetrics();
  }

  // Determine analysis region
  const startX = cropRegion ? Math.floor(cropRegion.x * width) : 0;
  const startY = cropRegion ? Math.floor(cropRegion.y * height) : 0;
  const regionW = cropRegion ? Math.floor(cropRegion.width * width) : width;
  const regionH = cropRegion ? Math.floor(cropRegion.height * height) : height;

  const safeW = Math.max(1, Math.min(regionW, width - startX));
  const safeH = Math.max(1, Math.min(regionH, height - startY));

  const imgData = ctx.getImageData(startX, startY, safeW, safeH);
  const data = imgData.data;

  // 1. Color Histogram & Channel Means
  let sumR = 0, sumG = 0, sumB = 0;
  const rHistogram = new Array(16).fill(0);
  const gHistogram = new Array(16).fill(0);
  const bHistogram = new Array(16).fill(0);
  const hslHueBins = new Array(12).fill(0);

  const totalPixels = safeW * safeH;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    sumR += r;
    sumG += g;
    sumB += b;

    rHistogram[Math.floor(r / 16)]++;
    gHistogram[Math.floor(g / 16)]++;
    bHistogram[Math.floor(b / 16)]++;

    // Calculate Hue for HSL binning
    const hsl = rgbToHsl(r, g, b);
    const hueBin = Math.floor((hsl.h * 360) / 30) % 12;
    hslHueBins[hueBin]++;
  }

  const meanR = sumR / totalPixels;
  const meanG = sumG / totalPixels;
  const meanB = sumB / totalPixels;

  // Normalize histograms to percentages
  const normRHist = rHistogram.map(v => Number(((v / totalPixels) * 100).toFixed(1)));
  const normGHist = gHistogram.map(v => Number(((v / totalPixels) * 100).toFixed(1)));
  const normBHist = bHistogram.map(v => Number(((v / totalPixels) * 100).toFixed(1)));
  const normHueBins = hslHueBins.map(v => Number(((v / totalPixels) * 100).toFixed(1)));

  // 2. Texture & Edge Analysis using Sobel Filter Simulation
  let edgeEnergy = 0;
  let brightnessVariance = 0;

  for (let y = 1; y < safeH - 1; y += 2) {
    for (let x = 1; x < safeW - 1; x += 2) {
      const idx = (y * safeW + x) * 4;
      const gray = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
      
      const idxRight = (y * safeW + (x + 1)) * 4;
      const grayRight = 0.299 * data[idxRight] + 0.587 * data[idxRight + 1] + 0.114 * data[idxRight + 2];

      const idxDown = ((y + 1) * safeW + x) * 4;
      const grayDown = 0.299 * data[idxDown] + 0.587 * data[idxDown + 1] + 0.114 * data[idxDown + 2];

      const dx = Math.abs(gray - grayRight);
      const dy = Math.abs(gray - grayDown);
      edgeEnergy += Math.sqrt(dx * dx + dy * dy);

      const grayDiff = gray - (0.299 * meanR + 0.587 * meanG + 0.114 * meanB);
      brightnessVariance += grayDiff * grayDiff;
    }
  }

  const sampledPixels = (safeW * safeH) / 4;
  const avgEdgeDensity = sampledPixels > 0 ? (edgeEnergy / sampledPixels) : 0;
  const stdDevBrightness = sampledPixels > 0 ? Math.sqrt(brightnessVariance / sampledPixels) : 0;

  // 3. Weave Granularity & Texture Metrics
  const weaveScore = Math.min(100, Math.round((avgEdgeDensity / 35) * 100));
  const fiberGranularity = Math.min(100, Math.round((stdDevBrightness / 60) * 100));

  // Determine structural pattern estimation
  let estimatedPattern = 'Plain Weave';
  if (avgEdgeDensity > 28 && stdDevBrightness > 35) {
    estimatedPattern = 'Twill / Denim Weave';
  } else if (avgEdgeDensity > 20 && stdDevBrightness <= 25) {
    estimatedPattern = 'Satin / Smooth Weave';
  } else if (avgEdgeDensity > 35) {
    estimatedPattern = 'Knit / Textured Loop';
  } else if (avgEdgeDensity < 12) {
    estimatedPattern = 'Non-Woven / Felted';
  }

  // 4. Anomaly & Foreign Material Detection (Zippers, Buttons, Metal, Synthetic Gloss)
  const isHighMetallicGloss = meanR > 210 && meanG > 210 && meanB > 210 && stdDevBrightness > 50;
  const isHighContrastAnomaly = stdDevBrightness > 65;

  let contaminationScore = 0;
  if (isHighMetallicGloss) contaminationScore += 45;
  if (isHighContrastAnomaly) contaminationScore += 30;
  if (avgEdgeDensity > 45) contaminationScore += 20;
  contaminationScore = Math.min(100, contaminationScore);

  return {
    dimensions: { width: safeW, height: safeH },
    colorStats: {
      rgbMean: { r: Math.round(meanR), g: Math.round(meanG), b: Math.round(meanB) },
      hexDominant: rgbToHex(Math.round(meanR), Math.round(meanG), Math.round(meanB)),
      rHistogram: normRHist,
      gHistogram: normGHist,
      bHistogram: normBHist,
      hueSpectrum: normHueBins
    },
    textureStats: {
      edgeDensity: Number(avgEdgeDensity.toFixed(2)),
      stdDevBrightness: Number(stdDevBrightness.toFixed(2)),
      weaveScore,
      fiberGranularity,
      estimatedPattern
    },
    anomalyStats: {
      contaminationScore,
      hasMetallicGlint: isHighMetallicGloss,
      hasHighContrastDefects: isHighContrastAnomaly
    }
  };
}

// Convert RGB to HSL
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h, s, l };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function getEmptyMetrics() {
  return {
    dimensions: { width: 0, height: 0 },
    colorStats: {
      rgbMean: { r: 0, g: 0, b: 0 },
      hexDominant: '#000000',
      rHistogram: new Array(16).fill(0),
      gHistogram: new Array(16).fill(0),
      bHistogram: new Array(16).fill(0),
      hueSpectrum: new Array(12).fill(0)
    },
    textureStats: {
      edgeDensity: 0,
      stdDevBrightness: 0,
      weaveScore: 0,
      fiberGranularity: 0,
      estimatedPattern: 'Unknown'
    },
    anomalyStats: {
      contaminationScore: 0,
      hasMetallicGlint: false,
      hasHighContrastDefects: false
    }
  };
}
