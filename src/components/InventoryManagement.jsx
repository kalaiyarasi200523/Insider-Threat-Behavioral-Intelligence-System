import React, { useState, useEffect } from 'react';
import { Package, PlusCircle, Search, Filter, Edit, Trash2, Truck, CheckCircle2, RefreshCw, Zap, ArrowRight, ShieldCheck, Calendar, Palette } from 'lucide-react';

export function InventoryManagement({ onSelectBatchForAnalysis }) {
  const [batches, setBatches] = useState([]);
  const [collections, setCollections] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [conditionFilter, setConditionFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);

  // Form Inputs for Milestone 1 Batch Management
  const [batchCode, setBatchCode] = useState('');
  const [fabricName, setFabricName] = useState('');
  const [materialType, setMaterialType] = useState('100% Cotton');
  const [wasteCategory, setWasteCategory] = useState('Pre-Consumer Cutting Scrap');
  const [condition, setCondition] = useState('Good');
  const [quantityKg, setQuantityKg] = useState(1000);
  const [color, setColor] = useState('Indigo / Blue');
  const [source, setSource] = useState('Global Textile Sorting Center #04');
  const [collectionDate, setCollectionDate] = useState(new Date().toISOString().substring(0, 10));

  useEffect(() => {
    fetchInventory();
    fetchCollections();
  }, [categoryFilter, conditionFilter, searchQuery]);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/api/inventory/batches?waste_category=${categoryFilter}&condition=${conditionFilter}&search_query=${encodeURIComponent(searchQuery)}`);
      if (res.ok) {
        const data = await res.json();
        setBatches(data);
        setLoading(false);
        return;
      }
    } catch (err) {}

    // Fallback data
    setBatches(getFallbackBatches());
    setLoading(false);
  };

  const fetchCollections = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/inventory/collections');
      if (res.ok) {
        const data = await res.json();
        setCollections(data);
        return;
      }
    } catch (err) {}

    setCollections([
      { id: "COL-101", batch_code: "DENIM-101", pickup_location: "Loading Dock #3", collector_name: "EcoLogistics Truck #4", scheduled_date: "2026-08-16 17:00", status: "Scheduled" }
    ]);
  };

  const handleAddBatch = async (e) => {
    e.preventDefault();
    const newBatch = {
      batch_code: batchCode || `BATCH-${Math.floor(Math.random()*1000)}`,
      fabric_name: fabricName,
      material_type: materialType,
      blend_ratios: [{ fiber: materialType.split(' ')[0], ratio: 100, type: 'Natural' }],
      weave_type: 'Plain Weave',
      waste_category: wasteCategory,
      condition,
      quantity_kg: Number(quantityKg),
      color,
      contamination_score: 10,
      source,
      collection_date: collectionDate
    };

    try {
      const res = await fetch('http://localhost:8000/api/inventory/batches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBatch)
      });
      if (res.ok) {
        setShowAddModal(false);
        resetForm();
        fetchInventory();
        return;
      }
    } catch (err) {}

    // Fallback
    setBatches([{ ...newBatch, id: "BATCH-" + Math.random().toString(36).substring(2, 7), recyclability_score: 88, circularity_score: 87.5, circularity_category: "High Recovery Potential" }, ...batches]);
    setShowAddModal(false);
    resetForm();
  };

  const handleDeleteBatch = async (id) => {
    if (!window.confirm('Are you sure you want to delete this waste batch record?')) return;
    try {
      await fetch(`http://localhost:8000/api/inventory/batches/${id}`, { method: 'DELETE' });
    } catch (err) {}
    setBatches(prev => prev.filter(b => b.id !== id && b.batch_code !== id));
  };

  const resetForm = () => {
    setBatchCode('');
    setFabricName('');
    setMaterialType('100% Cotton');
    setWasteCategory('Pre-Consumer Cutting Scrap');
    setCondition('Good');
    setQuantityKg(1000);
    setColor('Indigo / Blue');
    setSource('Global Textile Sorting Center #04');
    setCollectionDate(new Date().toISOString().substring(0, 10));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner with Required Official Milestone 1 Title */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-mono font-bold text-[10px] border border-emerald-800">
                  STEP 1 IN PIPELINE
                </span>
                <h2 className="text-xl font-extrabold text-slate-100">
                  Milestone 1: Textile Waste Inventory & Batch Management
                </h2>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Register waste batches, track collection schedules, and route batches to AI analysis</p>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center gap-2 transition shadow-lg shadow-emerald-950/40"
          >
            <PlusCircle className="w-4 h-4" /> Register New Waste Batch
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel rounded-xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Waste Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">All Categories</option>
              <option value="Post-Consumer">Post-Consumer Apparel</option>
              <option value="Pre-Consumer">Pre-Consumer Scrap</option>
              <option value="Technical">Industrial Technical Rolls</option>
              <option value="Hardware">Hardware Contaminated</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Condition</label>
            <select
              value={conditionFilter}
              onChange={(e) => setConditionFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">All Conditions</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Contaminated">Contaminated</option>
            </select>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search batch code / fabric..."
            className="w-full bg-slate-950 border border-slate-800 rounded pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Inventory Batch Table */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-100">Registered Textile Waste Batches ({batches.length})</h3>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-400">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-emerald-400" />
            <p className="text-xs">Loading Inventory Records...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 px-3 font-semibold">Waste Batch ID</th>
                  <th className="py-2.5 px-3 font-semibold">Fabric Type / Name</th>
                  <th className="py-2.5 px-3 font-semibold">Color</th>
                  <th className="py-2.5 px-3 font-semibold">Condition</th>
                  <th className="py-2.5 px-3 font-semibold">Quantity / Weight</th>
                  <th className="py-2.5 px-3 font-semibold">Source</th>
                  <th className="py-2.5 px-3 font-semibold">Collection Date</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {batches.map((b) => (
                  <tr key={b.id || b.batch_code} className="hover:bg-slate-900/60 transition">
                    <td className="py-3 px-3 font-mono font-bold text-emerald-400">{b.batch_code}</td>
                    <td className="py-3 px-3 text-slate-200 font-semibold">{b.fabric_name}</td>
                    <td className="py-3 px-3 text-slate-300">{b.color || 'Indigo / Blue'}</td>
                    <td className="py-3 px-3 text-slate-300">{b.condition}</td>
                    <td className="py-3 px-3 font-mono font-semibold text-cyan-400">{b.quantity_kg} kg</td>
                    <td className="py-3 px-3 text-slate-400">{b.source}</td>
                    <td className="py-3 px-3 font-mono text-slate-400 text-[11px]">{b.collection_date || b.date_added || '2026-08-16'}</td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {onSelectBatchForAnalysis && (
                          <button
                            onClick={() => onSelectBatchForAnalysis(b)}
                            className="py-1 px-2.5 rounded bg-emerald-950 hover:bg-emerald-900 text-emerald-300 text-[11px] font-bold border border-emerald-800 flex items-center gap-1"
                            title="Process in Milestone 2 & 3 AI Pipeline"
                          >
                            <Zap className="w-3 h-3" /> Process M2/M3 AI
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteBatch(b.id || b.batch_code)}
                          className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-800 transition"
                          title="Delete Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Collection Schedules Section */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <Truck className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold text-slate-100">Waste Collection & Pickup Schedules</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {collections.map((col) => (
            <div key={col.id} className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <div className="font-bold text-slate-200 mb-0.5">Batch [{col.batch_code}] Collection</div>
                <div className="text-slate-400 text-[11px]">Location: {col.pickup_location}</div>
                <div className="text-slate-400 text-[11px]">Collector: {col.collector_name}</div>
                <div className="text-emerald-400 font-mono text-[10px] mt-1">{col.scheduled_date}</div>
              </div>
              <span className="px-2.5 py-1 bg-amber-950 text-amber-300 text-[10px] font-bold rounded-full border border-amber-800">
                {col.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Register Batch Modal supporting all Milestone 1 Fields */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel rounded-2xl p-6 w-full max-w-lg border border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <PlusCircle className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-100">Register New Waste Batch (Milestone 1)</h3>
            </div>

            <form onSubmit={handleAddBatch} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Waste Batch ID / Code</label>
                  <input
                    type="text"
                    value={batchCode}
                    onChange={(e) => setBatchCode(e.target.value)}
                    placeholder="e.g. COTTON-884"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Fabric Type / Name</label>
                  <input
                    type="text"
                    value={fabricName}
                    onChange={(e) => setFabricName(e.target.value)}
                    placeholder="e.g. Organic Cotton Denim"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Source / Origin</label>
                  <input
                    type="text"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    placeholder="e.g. Global Sorting Depot #04"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Quantity / Weight (kg)</label>
                  <input
                    type="number"
                    value={quantityKg}
                    onChange={(e) => setQuantityKg(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Color</label>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    placeholder="e.g. Indigo Blue"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Condition</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Poor">Poor</option>
                    <option value="Contaminated">Contaminated</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Collection Date</label>
                <input
                  type="date"
                  value={collectionDate}
                  onChange={(e) => setCollectionDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="py-2 px-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold"
                >
                  Save Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function getFallbackBatches() {
  return [
    { id: "BATCH-001", batch_code: "DENIM-101", fabric_name: "Indigo Cotton Denim", waste_category: "Post-Consumer Apparel", condition: "Excellent", quantity_kg: 1200, color: "Indigo Blue", source: "Global Sorting Center #04", collection_date: "2026-07-20" },
    { id: "BATCH-002", batch_code: "POLY-204", fabric_name: "60/40 Poly-Cotton Workwear Scrap", waste_category: "Pre-Consumer Cutting Scrap", condition: "Good", quantity_kg: 2500, color: "Teal Green", source: "Textile Mill Offcuts #12", collection_date: "2026-07-22" },
    { id: "BATCH-003", batch_code: "WOOL-309", fabric_name: "Heavy Ribbed Wool Knitwear", waste_category: "Post-Consumer Knitwear", condition: "Good", quantity_kg: 850, color: "Ochre Brown", source: "NGO Collection Depot", collection_date: "2026-07-25" },
    { id: "BATCH-004", batch_code: "NYLON-412", fabric_name: "High-Tenacity Nylon Technical Roll", waste_category: "Industrial Technical Fabric", condition: "Excellent", quantity_kg: 3000, color: "Dark Black", source: "Automotive Trim Factory", collection_date: "2026-07-28" },
    { id: "BATCH-005", batch_code: "HARDWARE-99", fabric_name: "Garment Scrap w/ Zipper Anomaly", waste_category: "Hardware Contaminated Waste", condition: "Contaminated", quantity_kg: 1500, color: "Red Scrap", source: "Garment Dismantling Plant", collection_date: "2026-08-01" }
  ];
}
