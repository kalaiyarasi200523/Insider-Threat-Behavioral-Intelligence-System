# Textile Waste Intelligence Platform — Milestone 3: Sustainability Intelligence & Recommendations

An AI-powered multi-spectral textile recognition, waste categorization, recyclability scoring, and sustainability intelligence platform with a Python FastAPI backend and React + Vite frontend.

---

## 🌟 Key Features Across Milestones

### Milestone 1 & 2 Core (Preserved)
1. **Textile Image Analysis Engine (`src/engine/imageEngine.js`)**: Canvas-based ROI image scanner with live webcam stream support, multi-spectral HSL/RGB color histogram extraction, and Sobel edge texture density operator.
2. **Material Classification Workflows (`src/engine/materialClassifier.js`)**: 4-stage pipeline for estimating fiber blend composition ratios (Cotton, Polyester, Wool, Nylon, Viscose, Elastane), weave patterns, and NIR absorption fingerprints.
3. **Waste Categorization Models (`src/engine/wasteCategorizer.js`)**: Industrial quality grading (Grade A+ to Grade F), optical sortability index, defect warning flags, and sorting bin routing.
4. **Recyclability Assessment (`src/engine/recyclabilityAssessor.js`)**: Process pathway suitability scoring and circular recycler destination matching.
5. **Report Generator (`src/engine/reportGenerator.js`)**: Printable HTML certificates and audit JSON exporter.

### Milestone 3 New Additions
1. **Sustainability Intelligence Engine (`backend/services/sustainability_engine.py` & `src/engine/sustainabilityEngine.js`)**:
   - Carbon footprint estimation, waste diversion, resource recovery, and benchmarking against industry average (58.4).
2. **Weighted Circularity Scoring Model**:
   - **Material Recyclability**: 35%
   - **Material Condition**: 20%
   - **Reuse Potential**: 20%
   - **Environmental Benefit**: 15%
   - **Processing Feasibility**: 10%
   - **Categorization**: *Excellent Recovery Potential* (≥85), *High Recovery Potential* (70–84.9), *Moderate Recovery Potential* (55–69.9), *Limited Recovery Potential* (40–54.9), *Disposal Recommended* (<40).
3. **Recycling Recommendation Engine**:
   - Rules-based routing for *Fiber Recycling*, *Mechanical Recycling*, *Chemical Recycling*, *Fabric Reuse*, *Upcycling*, *Donation*, and *Industrial Recovery*.
4. **Environmental Impact Assessment**:
   - CO2 emissions saved (kg CO2e), Fresh Water preserved (Liters), Landfill reduction (kg), Energy conserved (kWh), Trees absorption equivalency, Car miles avoided.
5. **Python FastAPI Backend Server**:
   - Pydantic validated REST endpoints exposing `/api/sustainability/analysis`, `/api/recommendations`, `/api/environmental-impact`, `/api/circular-economy/analytics`, `/api/sustainability/dashboard`.
6. **React Sustainability Dashboard (`src/components/SustainabilityDashboard.jsx`)**:
   - Interactive batch condition and weight selectors with real-time score ring gauges, 5-factor weight breakdown bars, environmental savings cards, and recommendation cards.

---

## 📂 Folder Structure

```
textile-waste-platform/
├── backend/
│   ├── main.py                     # FastAPI entry point & CORS configuration
│   ├── requirements.txt            # Python dependencies (FastAPI, uvicorn, pydantic)
│   ├── test_sustainability.py      # Python backend test suite
│   ├── api/
│   │   └── sustainability_routes.py # REST API endpoints
│   ├── schemas/
│   │   └── sustainability.py       # Pydantic request/response data models
│   └── services/
│       └── sustainability_engine.py # Weighted circularity & impact math engine
├── src/
│   ├── App.jsx                     # Main workspace linking all 6 milestone tabs
│   ├── main.jsx                    # React entry point
│   ├── index.css                   # Glassmorphic dark styling system
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation header with active user profile
│   │   ├── LoginPage.jsx           # Industrial authentication & one-click demo login
│   │   ├── SampleLibrary.jsx       # 5 pre-loaded benchmark textile samples
│   │   ├── ImageAnalysisEngine.jsx # Live Canvas scanner & spectral diagnostics
│   │   ├── ClassificationWorkflow.jsx # 4-stage pipeline & fiber composition bar
│   │   ├── WasteCategorizationView.jsx # Industrial grade & defect warning list
│   │   ├── RecyclabilityAssessmentView.jsx # Circularity gauge & destination routing
│   │   ├── SustainabilityDashboard.jsx   # Milestone 3 Sustainability Dashboard
│   │   └── ReportGeneratorView.jsx # Live report previewer & JSON/PDF export
│   └── engine/
│       ├── imageEngine.js          # Canvas computer vision engine
│       ├── materialClassifier.js   # Fiber blend ratio classifier
│       ├── wasteCategorizer.js     # Waste grading models & sorting bin rules
│       ├── recyclabilityAssessor.js# Recyclability scoring & circular metrics
│       ├── sustainabilityEngine.js # Milestone 3 JS sustainability engine & API client
│       └── reportGenerator.js      # PDF/HTML report compiler
├── tests/
│   ├── engine.test.js              # Milestone 2 unit test suite
│   └── milestone3.test.js          # Milestone 3 JS unit test suite
├── package.json
└── README.md
```

---

## 🛠️ Setup & Execution Guide

### 1. Run Python FastAPI Backend Server
In VS Code Terminal:
```bash
python -m uvicorn backend.main:app --port 8000 --reload
```
- API Endpoint: `http://localhost:8000`
- Interactive Swagger Documentation: `http://localhost:8000/docs`

### 2. Run React Vite Frontend Server
In a second terminal window:
```bash
npm run dev
```
Open `http://localhost:3000` (or `http://localhost:3001`).

---

## 🧪 Testing Instructions

### Run Milestone 3 Python Backend Unit Tests
```bash
npm run test:backend
# or
python backend/test_sustainability.py
```

### Run Milestone 3 JS Frontend Engine Unit Tests
```bash
npm run test:milestone3
```

### Run Milestone 2 Verification Tests
```bash
npm test
```
