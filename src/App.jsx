import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LoginPage } from './components/LoginPage';
import { SampleLibrary, SAMPLE_TEXTILES } from './components/SampleLibrary';
import { ImageAnalysisEngine } from './components/ImageAnalysisEngine';
import { ClassificationWorkflow } from './components/ClassificationWorkflow';
import { WasteCategorizationView } from './components/WasteCategorizationView';
import { RecyclabilityAssessmentView } from './components/RecyclabilityAssessmentView';
import { SustainabilityDashboard } from './components/SustainabilityDashboard';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { RoleDashboard } from './components/RoleDashboard';
import { ReportsView } from './components/ReportsView';
import { NotificationPage } from './components/NotificationPage';
import { InventoryManagement } from './components/InventoryManagement';
import { ReportGeneratorView } from './components/ReportGeneratorView';

import { classifyMaterial } from './engine/materialClassifier';
import { categorizeWaste } from './engine/wasteCategorizer';
import { assessRecyclability } from './engine/recyclabilityAssessor';

export function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('inventory_module'); // Default to Milestone 1
  const [selectedSample, setSelectedSample] = useState(SAMPLE_TEXTILES[0]);
  const [imageAnalysis, setImageAnalysis] = useState(null);
  const [classification, setClassification] = useState(null);
  const [wasteData, setWasteData] = useState(null);
  const [recyclability, setRecyclability] = useState(null);

  // Recalculate full engine pipeline when image analysis or sample updates
  useEffect(() => {
    if (!imageAnalysis) return;

    // 1. Run Material Classification Workflow
    const classResult = classifyMaterial(imageAnalysis, selectedSample);
    setClassification(classResult);

    // 2. Run Waste Categorization Models
    const wasteResult = categorizeWaste(imageAnalysis, classResult, selectedSample?.category);
    setWasteData(wasteResult);

    // 3. Run Recyclability Assessment System
    const recyclabilityResult = assessRecyclability(classResult, wasteResult);
    setRecyclability(recyclabilityResult);
  }, [imageAnalysis, selectedSample]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setActiveTab('inventory_module'); // Set Milestone 1 as primary tab on login
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const handleSelectSample = (sample) => {
    setSelectedSample(sample);
  };

  const handleImageAnalyzed = (metrics) => {
    setImageAnalysis(metrics);
  };

  const handleSelectBatchForAnalysis = (batch) => {
    const matchingSample = SAMPLE_TEXTILES.find(s => s.name.toLowerCase().includes(batch.fabric_name.toLowerCase()) || s.material.toLowerCase().includes(batch.material_type.toLowerCase())) || SAMPLE_TEXTILES[0];
    setSelectedSample(matchingSample);
    setActiveTab('analyzer'); // Navigate to Milestone 2 AI Material Recognition
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div>
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={user}
          onLogout={handleLogout}
          onUpdateUser={handleUpdateUser}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {!user ? (
            /* Login Gateway Screen */
            <LoginPage onLoginSuccess={handleLoginSuccess} />
          ) : (
            /* Authenticated Platform Dashboard */
            <div>
              {/* Sample Textile Benchmark Selection Header for Milestone 2 Scanner */}
              {['analyzer', 'classification', 'categorization', 'recyclability'].includes(activeTab) && (
                <SampleLibrary selectedSample={selectedSample} onSelectSample={handleSelectSample} />
              )}

              {/* Main Workspace based on Active Navigation Tab */}
              {/* Milestone 1: Inventory & Auth */}
              {activeTab === 'inventory_module' && (
                <InventoryManagement onSelectBatchForAnalysis={handleSelectBatchForAnalysis} />
              )}

              {/* Milestone 2: Material Recognition & Classification */}
              {activeTab === 'analyzer' && (
                <div>
                  <ImageAnalysisEngine selectedSample={selectedSample} onImageAnalyzed={handleImageAnalyzed} />
                  {classification && <ClassificationWorkflow classification={classification} />}
                  {wasteData && <WasteCategorizationView wasteData={wasteData} />}
                  {recyclability && <RecyclabilityAssessmentView recyclability={recyclability} />}
                  <SustainabilityDashboard
                    imageAnalysis={imageAnalysis}
                    classification={classification}
                    wasteData={wasteData}
                    recyclability={recyclability}
                  />
                </div>
              )}

              {activeTab === 'classification' && (
                <ClassificationWorkflow classification={classification} />
              )}

              {activeTab === 'categorization' && (
                <WasteCategorizationView wasteData={wasteData} />
              )}

              {activeTab === 'recyclability' && (
                <RecyclabilityAssessmentView recyclability={recyclability} />
              )}

              {/* Milestone 3: Sustainability Intelligence */}
              {activeTab === 'sustainability' && (
                <SustainabilityDashboard
                  imageAnalysis={imageAnalysis}
                  classification={classification}
                  wasteData={wasteData}
                  recyclability={recyclability}
                />
              )}

              {/* Milestone 4: Executive Analytics & Reports */}
              {activeTab === 'executive' && (
                <ExecutiveDashboard />
              )}

              {activeTab === 'role_dashboard' && (
                <RoleDashboard user={user} />
              )}

              {activeTab === 'reports_module' && (
                <ReportsView />
              )}

              {activeTab === 'notifications_page' && (
                <NotificationPage userRole={user.role} />
              )}

              {activeTab === 'report' && (
                <ReportGeneratorView
                  imageAnalysis={imageAnalysis}
                  classification={classification}
                  wasteData={wasteData}
                  recyclability={recyclability}
                  customMeta={{ facilityName: user.facility, inspectorName: user.name }}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {/* Persistent Platform Status Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-4 text-center text-xs text-slate-500 glass-panel">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Textile Waste Intelligence Platform &bull; Milestones 1 → 2 → 3 → 4 Active</span>
          <span>Authentication, Inventory Management, Sustainability Intelligence & Executive Dashboard Suite &bull; FastAPI + React</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
