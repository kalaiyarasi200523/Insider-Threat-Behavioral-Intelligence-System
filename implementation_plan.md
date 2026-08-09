# Implementation Plan - Milestone 3: Sustainability Intelligence & Recommendations

Implementation of **Milestone 3** for the **Textile Waste Intelligence Platform**. This extends the existing Milestone 1 & 2 image recognition, material classification, waste grading, and recyclability engine with sustainability intelligence, recommendation workflows, environmental impact assessment, weighted circularity scoring, and an interactive React Sustainability Dashboard backed by a Python/FastAPI API server.

## User Review Required

> [!IMPORTANT]
> Milestone 3 seamlessly integrates with existing Milestone 1 & 2 features without breaking any existing functionality.
> - A Python FastAPI backend is implemented in `backend/` exposing clean REST APIs.
> - The React frontend includes full API integration with auto-fallback to client-side JS engine, ensuring the app works both connected to FastAPI and in standalone browser mode.

## Proposed Changes

### 1. Backend Engine (Python / FastAPI)
#### [NEW] [backend/main.py](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/backend/main.py)
- FastAPI entry point with CORS middleware and API routers.

#### [NEW] [backend/schemas/sustainability.py](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/backend/schemas/sustainability.py)
- Pydantic models for request payload (material type, blend ratios, condition, weight, recyclability index) and response schemas.

#### [NEW] [backend/services/sustainability_engine.py](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/backend/services/sustainability_engine.py)
- **Sustainability Intelligence Engine**: Carbon footprint estimation, waste diversion, resource recovery, benchmarking.
- **Weighted Circularity Scoring**:
  - Material Recyclability = 35%
  - Material Condition = 20%
  - Reuse Potential = 20%
  - Environmental Benefit = 15%
  - Processing Feasibility = 10%
  - Categories: *Excellent Recovery Potential*, *High Recovery Potential*, *Moderate Recovery Potential*, *Limited Recovery Potential*, *Disposal Recommended*.
- **Recommendation Engine**: Fiber Recycling, Mechanical, Chemical, Reuse, Upcycling, Donation, Industrial Recovery.
- **Environmental Impact Assessment**: CO2, Water, Landfill, Energy savings formulas.
- **Circular Economy Analytics**: Recovery distribution & efficiency metrics.

#### [NEW] [backend/api/sustainability_routes.py](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/backend/api/sustainability_routes.py)
- REST endpoints:
  - `POST /api/sustainability/analysis`
  - `POST /api/recommendations`
  - `POST /api/environmental-impact`
  - `POST /api/circular-economy/analytics`
  - `POST /api/sustainability/dashboard` & `GET /api/sustainability/dashboard`

#### [NEW] [backend/requirements.txt](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/backend/requirements.txt)
- Dependencies: `fastapi`, `uvicorn`, `pydantic`.

### 2. Frontend Engine & Dashboard (React / Vite)
#### [NEW] [src/engine/sustainabilityEngine.js](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/src/engine/sustainabilityEngine.js)
- Client-side JS mirror of the sustainability intelligence & weighted circularity scoring engine, integrated with FastAPI client fetch routines.

#### [NEW] [src/components/SustainabilityDashboard.jsx](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/src/components/SustainabilityDashboard.jsx)
- React frontend dashboard for Milestone 3 featuring:
  - Weighted Circularity Score Card & Category Badges.
  - Environmental Impact Savings Cards (CO2, Water, Landfill, Energy).
  - Recommendation Matrix Cards (Mechanical, Chemical, Reuse, Upcycling, Donation).
  - Circular Economy Analytics & Material Recovery Distribution Charts.
  - Condition & Batch Quantity Interactive Controls.

#### [MODIFY] [src/components/Navbar.jsx](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/src/components/Navbar.jsx)
- Add **6. Sustainability Dashboard** tab.

#### [MODIFY] [src/App.jsx](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/src/App.jsx)
- Connect Milestone 2 output to Milestone 3 engine and render Sustainability Dashboard.

### 3. Tests & Documentation
#### [NEW] [tests/milestone3.test.js](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/tests/milestone3.test.js)
- JS test suite for Milestone 3 sustainability calculations and weighted scoring.

#### [NEW] [backend/test_sustainability.py](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/backend/test_sustainability.py)
- Python pytest suite for FastAPI endpoints.

#### [MODIFY] [README.md](file:///C:/Users/user/OneDrive/Desktop/textile-waste-platform/README.md)
- Complete Milestone 3 documentation, API specifications, weighted scoring breakdown, and execution commands.

## Verification Plan
1. Run JS unit test suite: `node tests/milestone3.test.js`
2. Run Python unit test suite: `python backend/test_sustainability.py`
3. Launch FastAPI backend: `python -m uvicorn backend.main:app --port 8000`
4. Launch Vite frontend: `npm run dev`
5. Test end-to-end user flow: Image Analysis → Material Classification → Waste Categorization → Recyclability Assessment → **Sustainability Dashboard & Recommendations**.
