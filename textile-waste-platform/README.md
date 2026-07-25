# Textile Waste Intelligence Platform — Milestone 2: Material Recognition & Waste Classification

An AI-powered computer vision and material classification engine for industrial textile recycling facilities. Milestone 2 focuses on fabric image analysis, fiber blend composition estimation, waste categorization grading, recyclability assessment, and automated classification report generation.

---

## 🚀 Key Milestone 2 Features

1. **Textile Image Analysis Engine (`src/engine/imageEngine.js`)**
   - Canvas-based image ingestion (File Upload & Live Webcam Stream).
   - Multi-spectral RGB & HSL color spectrum histogram extraction.
   - Sobel edge operator texture granularity & weave density score.
   - Foreign anomaly & hardware contamination detector (Zippers, Buttons, Metallic Threads).

2. **Material Classification Workflows (`src/engine/materialClassifier.js`)**
   - 4-stage pipeline: Signal Input → Feature Extraction → Neural Pattern Matching → Composition Estimation.
   - Fiber ratio spectrum calculator (Cotton, Polyester, Wool, Denim, Nylon, Viscose, Elastane).
   - Weave structure inference (Twill 3x1, Plain, Ribbed Knit, Satin, Non-Woven).
   - NIR Absorption Peak & Moisture Regain metrics.

3. **Waste Categorization Models (`src/engine/wasteCategorizer.js`)**
   - Waste origin classification (Pre-Consumer Cutting Scrap, Post-Consumer Garments, Industrial Technical Rolls, Hardware Contaminated).
   - Industrial Sorting Quality Grading System (Grade A+ to Grade F).
   - Defect severity flags & automated sorting bin designation (e.g., Bin #101 Pure Cellulosic).

4. **Recyclability Assessment Systems (`src/engine/recyclabilityAssessor.js`)**
   - Composite Recyclability Index score (0 to 100%).
   - Recycling pathway suitability scoring (Mechanical Open-End Spinning, Chemical Depolymerization, Shoddy Insulation, Thermal Recovery).
   - Circular Economy Environmental Offsets (kg CO2e saved, Water saved, Landfill diversion).
   - Recommended Circular Destination Routing.

5. **Waste Classification Report Generator (`src/engine/reportGenerator.js`)**
   - Printable HTML & PDF classification certificate renderer.
   - Custom tracking ID (`TWIP-M2-XXXXXXX`), QR verification code payload, & compliance audit JSON exporter.

---

## 📁 Folder Structure

```
textile-waste-platform/
├── index.html                      # Entry HTML container
├── package.json                    # Dependencies & NPM scripts
├── vite.config.js                  # Vite configuration
├── README.md                       # Documentation & setup guide
├── src/
│   ├── main.jsx                    # React entry point
│   ├── App.jsx                     # Main platform dashboard & workflow state hub
│   ├── index.css                   # Glassmorphic dark theme CSS & print styles
│   ├── engine/
│   │   ├── imageEngine.js          # Canvas computer vision & histogram engine
│   │   ├── materialClassifier.js   # Fiber blend ratio & classification workflow
│   │   ├── wasteCategorizer.js     # Waste grading models & sorting bin rules
│   │   ├── recyclabilityAssessor.js# Recyclability scoring & circular metrics
│   │   └── reportGenerator.js      # PDF/HTML report compiler
│   └── components/
│       ├── Navbar.jsx              # Platform navigation header
│       ├── SampleLibrary.jsx       # 5 Pre-loaded benchmark textile samples
│       ├── ImageAnalysisEngine.jsx # Live Canvas scanner & spectral diagnostics
│       ├── ClassificationWorkflow.jsx # 4-stage pipeline & fiber composition bar
│       ├── WasteCategorizationView.jsx # Industrial grade & defect warning list
│       ├── RecyclabilityAssessmentView.jsx # Circularity gauge & destination routing
│       └── ReportGeneratorView.jsx # Live report previewer & JSON/PDF export
└── tests/
    └── engine.test.js              # Automated unit test suite
```

---

## 🛠️ Installation & Setup Steps

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **NPM**: v9.0.0 or higher

### 1. Install Dependencies
Navigate to the project directory and install required npm packages:
```bash
cd C:\Users\user\.gemini\antigravity\scratch\textile-waste-platform
npm install
```

---

## 🏃 How to Run the Project

### Start Development Server
Launch the live interactive web interface:
```bash
npm run dev
```
The application will start at `http://localhost:3000`.

### Build Production Bundle
To compile optimized production assets:
```bash
npm run build
```

---

## 🧪 How to Test Every Feature

### 1. Run Automated Engine Unit Tests
Execute the standalone Node test script:
```bash
npm test
```
This validates:
- Image spectrum analysis calculations
- Fiber ratio classification output
- Waste grading rules and sorting bin assignments
- Recyclability score formulas and LCA environmental metrics
- Report JSON generation and HTML export format

### 2. Manual Interactive Testing Checklist
1. **Benchmark Textile Library**:
   - Click each pre-loaded sample card (*100% Indigo Cotton Denim*, *60/40 Poly-Cotton*, *Wool Knit*, *Nylon Technical*, *Hardware Contaminated Scrap*).
   - Verify that the multi-spectral metrics and classification workflow automatically update.
2. **Image Analysis Engine**:
   - Upload any local fabric image file or click **Live Stream Scanner** to use your webcam.
   - Verify canvas real-time ROI rendering, Sobel edge density meters, and color spectrum histograms.
3. **Classification Workflow**:
   - Navigate to Tab 2 (*Material Workflows*).
   - Inspect the 4-stage processing pipeline steps, confidence score, composite fiber ratio bar, and NIR absorption fingerprint.
4. **Waste Categorization**:
   - Navigate to Tab 3 (*Waste Categorization*).
   - Check the assigned Industrial Grade badge (e.g. Grade A+ / Grade B), Purity rating, automated sorting bin ID, and defect warning flags.
5. **Recyclability Assessment**:
   - Navigate to Tab 4 (*Recyclability Assessment*).
   - Check the 0-100 Recyclability Index gauge, process pathway suitability bars, LCA environmental offsets (CO2, Water), and destination recycler routing table.
6. **Report Generator**:
   - Navigate to Tab 5 (*Classification Reports*).
   - Edit the Facility Name and Inspector ID.
   - Click **Download JSON Audit** to export raw data.
   - Click **Print / Save PDF Report** to view the printable certificate.
