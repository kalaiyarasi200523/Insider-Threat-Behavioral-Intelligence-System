# Textile Waste Intelligence Platform (Complete Milestones 1, 2, 3 & 4)

The **Textile Waste Intelligence Platform** is an enterprise-grade AI material recognition, waste classification, recyclability assessment, sustainability intelligence, and executive dashboard suite for industrial textile sorting mills and circular fashion supply chains.

---

## 🌟 Milestone System Capabilities

### 🔹 Milestone 1: Core Foundation, Auth & Inventory Management
- **User Authentication**: User Registration, Login, JWT Token Signature Verification, Protected Routes, User Profile Management.
- **Role-Based Access Control**:
  - `Recycling Facility Operator`
  - `AI Vision Engineer`
  - `Sustainability Manager`
  - `Textile Manufacturer`
  - `Administrator`
- **Textile Waste Inventory Management**: Add Waste Batch, View Waste Batches, View Batch Details, Update Batch, Delete Batch, Search & Multi-criteria Filter, Collection Schedule Tracking, and Source Monitoring.
- **Textile Dataset Foundation**: Integration metadata for **TIPS Textile Image Dataset**, **DeepFashion**, **Fashion-MNIST**, **Fabric Image Dataset**, and **Sustainable Fashion Dataset**.

### 🔹 Milestone 2: Material Recognition & Waste Classification
- Canvas ROI scanner & Sobel texture filter edge density extraction.
- RGB & HSL 16-bin color spectrum histogram extraction.
- 4-Stage Classification Workflow (Cotton, Polyester, Wool, Denim, Nylon, Viscose, Elastane).
- Industrial Quality Grading System (Grade A+ to F) and automated sorting bin designation (Bin #101, Bin #204, Bin #302, Bin #99).
- Printable PDF/HTML Report Generator with QR payload verification.

### 🔹 Milestone 3: Sustainability Intelligence & Recommendations
- **Weighted Circularity Scoring Engine**:
  $$\text{Score} = (\text{Recyclability} \times 0.35) + (\text{Condition} \times 0.20) + (\text{Reuse} \times 0.20) + (\text{Environmental} \times 0.15) + (\text{Feasibility} \times 0.10)$$
- **Circularity Categories**: *Excellent Recovery Potential*, *High Recovery Potential*, *Moderate Recovery Potential*, *Limited Recovery Potential*, *Disposal Recommended*.
- **LCA Environmental Offsets**: CO2 saved (kg CO2e), Fresh Water preserved (Liters), Landfill diversion (kg).
- **Rules-Based Recommendation Engine**: Fiber Open-End Spinning, Mechanical Garnetting, Chemical Depolymerization, Fabric Reuse, Upcycling, Donation, Industrial Downcycling.

### 🔹 Milestone 4: Executive Dashboard, Notifications & Real Exports
- **15 Executive KPI Cards**: Total Batches, Quantity, Recyclable, Reusable, Repairable, Upcyclable, Compostable, Hazardous, Avg Recyclability, Avg Reuse, Avg Sustainability, Overall Circularity, CO2, Water, Landfill.
- **Interactive Charts**: Category Distribution, Fabric Type Volume, Monthly Volume & CO2 Trends.
- **Role-Based Dashboards**: Custom persona views for Operators, Managers, Manufacturers, and Admins.
- **Notification & Alert System**: Header Bell Icon with unread count badge, 5 Alert Types (*Collection Alert*, *Recycling Opportunity*, *Sustainability Milestone*, *Inventory Warning*, *Platform Announcement*), 4 Priorities (`INFO`, `WARNING`, `HIGH`, `CRITICAL`), and Admin Announcement Creator.
- **Advanced Reports & Real Export Module**: Certified PDF Export & Excel/CSV Export endpoints.
- **Docker Containerization**: `Dockerfile.backend`, `Dockerfile.frontend`, `docker-compose.yml`.

---

## 🏃 Quick Start & Execution

### 1. Python FastAPI Backend Server
```bash
python -m uvicorn backend.main:app --port 8000 --reload
```
Interactive OpenAPI Swagger Docs: `http://localhost:8000/docs`

### 2. React Vite Frontend Server
```bash
npm run dev
```
Local Application: **`http://localhost:3000`**

### 3. Run All Test Suites
```bash
# Python Backend Milestone 1 Tests
python backend/test_milestone1.py

# Python Backend Milestone 4 Tests
python backend/test_milestone4.py

# JS Engine Milestone 3 Tests
npm run test:milestone3

# JS Engine Milestone 2 Tests
npm test
```

### 4. Run Docker Stack
```bash
docker-compose up --build
```
