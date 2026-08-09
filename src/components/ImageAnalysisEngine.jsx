import React, { useRef, useEffect, useState } from 'react';
import { Camera, Upload, Eye, Cpu, Zap, Activity, RefreshCw, AlertTriangle } from 'lucide-react';
import { analyzeCanvasImageData } from '../engine/imageEngine';

export function ImageAnalysisEngine({ selectedSample, onImageAnalyzed }) {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisMetrics, setAnalysisMetrics] = useState(null);
  const [roi, setRoi] = useState({ x: 0.1, y: 0.1, width: 0.8, height: 0.8 });
  const [currentImageSrc, setCurrentImageSrc] = useState(null);

  // Render selected sample or default image onto canvas
  useEffect(() => {
    if (selectedSample) {
      drawSampleToCanvas(selectedSample);
    } else {
      drawDefaultCanvas();
    }
  }, [selectedSample]);

  // Render sample pattern to HTML5 Canvas
  const drawSampleToCanvas = (sample) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;

    // Fill background gradient based on sample color scheme
    let colorStart = '#1e3a8a';
    let colorEnd = '#172554';
    if (sample.id.includes('poly')) { colorStart = '#065f46'; colorEnd = '#115e59'; }
    if (sample.id.includes('wool')) { colorStart = '#78350f'; colorEnd = '#451a03'; }
    if (sample.id.includes('nylon')) { colorStart = '#312e81'; colorEnd = '#1e1b4b'; }
    if (sample.id.includes('contaminated')) { colorStart = '#881337'; colorEnd = '#4c0519'; }

    const grad = ctx.createLinearGradient(0, 0, 600, 400);
    grad.addColorStop(0, colorStart);
    grad.addColorStop(1, colorEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 400);

    // Draw weave structure lines
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';

    const step = sample.texturePattern === 'twill' ? 8 : (sample.texturePattern === 'knit' ? 14 : 10);
    for (let x = 0; x < 600; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (sample.texturePattern === 'twill' ? 200 : 0), 400);
      ctx.stroke();
    }
    for (let y = 0; y < 400; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y + (sample.texturePattern === 'twill' ? -100 : 0));
      ctx.stroke();
    }

    // Draw metallic zipper anomaly if contaminated
    if (sample.texturePattern === 'anomaly') {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(250, 50, 40, 300);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(265, 120, 10, 40); // Metallic slider
    }

    runAnalysis(canvas);
  };

  const drawDefaultCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;
    
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 600, 400);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Select a sample, upload image, or enable webcam', 300, 200);

    runAnalysis(canvas);
  };

  const runAnalysis = (canvas) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const metrics = analyzeCanvasImageData(canvas, roi);
      setAnalysisMetrics(metrics);
      if (onImageAnalyzed) {
        onImageAnalyzed(metrics);
      }
      setIsAnalyzing(false);
    }, 200);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = 600;
        canvas.height = 400;
        ctx.drawImage(img, 0, 0, 600, 400);
        setCurrentImageSrc(event.target.result);
        runAnalysis(canvas);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsWebcamActive(true);
      }
    } catch (err) {
      alert('Webcam access failed or denied: ' + err.message);
    }
  };

  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      setIsWebcamActive(false);
    }
  };

  const captureWebcamFrame = () => {
    if (!videoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;
    ctx.drawImage(videoRef.current, 0, 0, 600, 400);
    stopWebcam();
    runAnalysis(canvas);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
      {/* Left Column: Canvas Scanner & Video Controls */}
      <div className="lg:col-span-7 glass-panel rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <h3 className="font-bold text-slate-100 text-lg">Textile Image Analysis Engine</h3>
            </div>
            <div className="flex items-center gap-2">
              {isAnalyzing && (
                <span className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Processing ROI...
                </span>
              )}
              <span className="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Resolution: 600x400
              </span>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center min-h-[320px]">
            {isWebcamActive ? (
              <div className="relative w-full h-full">
                <video ref={videoRef} autoPlay playsInline className="w-full h-[320px] object-cover" />
                <button
                  onClick={captureWebcamFrame}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-full shadow-lg flex items-center gap-2 text-sm"
                >
                  <Camera className="w-4 h-4" /> Capture Frame
                </button>
              </div>
            ) : (
              <canvas ref={canvasRef} className="w-full h-[320px] object-cover" />
            )}

            {/* Scanning Laser Line Micro-animation */}
            {isAnalyzing && (
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scanline pointer-events-none shadow-[0_0_15px_#06b6d4]"></div>
            )}
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-800">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 border border-slate-700 transition"
          >
            <Upload className="w-4 h-4 text-cyan-400" /> Upload Textile Image
          </button>

          {isWebcamActive ? (
            <button
              onClick={stopWebcam}
              className="py-2.5 px-4 rounded-lg bg-red-900/50 hover:bg-red-800/50 text-red-200 font-semibold text-xs border border-red-700 transition"
            >
              Stop Webcam
            </button>
          ) : (
            <button
              onClick={startWebcam}
              className="flex-1 py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 border border-slate-700 transition"
            >
              <Camera className="w-4 h-4 text-emerald-400" /> Live Stream Scanner
            </button>
          )}

          <button
            onClick={() => runAnalysis(canvasRef.current)}
            className="py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <Zap className="w-4 h-4" /> Re-Analyze ROI
          </button>
        </div>
      </div>

      {/* Right Column: Multi-Spectral & Texture Metrics */}
      <div className="lg:col-span-5 glass-panel rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-slate-100 text-lg">Multi-Spectral Signal Diagnostics</h3>
          </div>

          {analysisMetrics ? (
            <div className="space-y-4">
              {/* Texture & Edge Density Metrics */}
              <div className="bg-slate-900/80 rounded-lg p-3.5 border border-slate-800">
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                  <span>Texture Edge Density (Sobel)</span>
                  <span className="font-mono text-cyan-400">{analysisMetrics.textureStats.edgeDensity} px</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                  <div
                    className="bg-cyan-500 h-full transition-all duration-500"
                    style={{ width: `${Math.min(100, analysisMetrics.textureStats.edgeDensity * 2.5)}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                  <span>Weave Pattern Granularity</span>
                  <span className="font-mono text-indigo-400">{analysisMetrics.textureStats.weaveScore}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full transition-all duration-500"
                    style={{ width: `${analysisMetrics.textureStats.weaveScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Color Histogram & RGB Distribution */}
              <div className="bg-slate-900/80 rounded-lg p-3.5 border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-300">Dominant RGB Color Mean</span>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: analysisMetrics.colorStats.hexDominant }}
                    ></span>
                    <span className="text-xs font-mono text-slate-400">{analysisMetrics.colorStats.hexDominant}</span>
                  </div>
                </div>

                {/* Color Spectrum Mini Histogram Bars */}
                <div className="h-12 flex items-end gap-1 pt-2">
                  {analysisMetrics.colorStats.hueSpectrum.map((val, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t transition-all duration-300"
                      style={{
                        height: `${Math.max(10, val * 2.5)}%`,
                        backgroundColor: `hsl(${idx * 30}, 80%, 55%)`
                      }}
                      title={`Hue ${idx * 30}°: ${val}%`}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                  <span>0° Red</span>
                  <span>120° Green</span>
                  <span>240° Blue</span>
                  <span>360°</span>
                </div>
              </div>

              {/* Contamination Alert Indicator */}
              <div className={`rounded-lg p-3.5 border flex items-center gap-3 ${
                analysisMetrics.anomalyStats.contaminationScore > 30
                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  : 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
              }`}>
                {analysisMetrics.anomalyStats.contaminationScore > 30 ? (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                ) : (
                  <Eye className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                <div>
                  <h4 className="text-xs font-bold">
                    {analysisMetrics.anomalyStats.contaminationScore > 30
                      ? `Anomaly Detected (${analysisMetrics.anomalyStats.contaminationScore}% contamination)`
                      : 'Clean Homogeneous Fabric Surface'}
                  </h4>
                  <p className="text-[11px] opacity-80">
                    Estimated structure: {analysisMetrics.textureStats.estimatedPattern}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              Awaiting canvas image ingestion...
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
          <span>Engine Status: <strong className="text-emerald-400">ONLINE</strong></span>
          <span>OpenCV.js Canvas Core</span>
        </div>
      </div>
    </div>
  );
}
