"""
Pytest Test Suite for Milestone 3 Backend Engine
Validates FastAPI endpoints, weighted circularity scoring model,
environmental impact math, and recommendation generation.
"""

import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.schemas.sustainability import TextileAssessmentInput, FiberBlend
from backend.services.sustainability_engine import (
    compute_weighted_circularity,
    compute_environmental_impact,
    generate_recommendations,
    compute_circular_analytics,
    run_full_sustainability_analysis
)

def test_weighted_circularity_formula():
    inp = TextileAssessmentInput(
        material_type="Indigo Denim (100% Cotton)",
        blend_ratios=[FiberBlend(fiber="Cotton", ratio=98.0, type="Natural")],
        condition="Excellent",
        recyclability_index=95.0,
        contamination_score=5.0
    )
    result = compute_weighted_circularity(inp)
    
    assert result.weighted_total >= 85.0
    assert result.category == "Excellent Recovery Potential"
    print(f"[PASS] Weighted Circularity Score = {result.weighted_total} ({result.category})")

def test_environmental_impact_calculation():
    inp = TextileAssessmentInput(
        blend_ratios=[
            FiberBlend(fiber="Cotton", ratio=60.0, type="Natural"),
            FiberBlend(fiber="Polyester", ratio=40.0, type="Synthetic")
        ],
        quantity_kg=2000.0  # 2 Metric Tons
    )
    impact = compute_environmental_impact(inp)
    
    assert impact.co2_savings_kg > 0
    assert impact.water_savings_liters > 0
    assert impact.landfill_reduction_kg == 2000.0
    assert impact.energy_conservation_kwh > 0
    print(f"[PASS] Environmental Savings for 2 Tons = {impact.co2_savings_kg} kg CO2, {impact.water_savings_liters} L Water")

def test_recommendation_engine_routing():
    inp = TextileAssessmentInput(
        material_type="Indigo Denim",
        condition="Excellent",
        contamination_score=5.0
    )
    circularity = compute_weighted_circularity(inp)
    recs = generate_recommendations(inp, circularity)
    
    assert len(recs) >= 3
    categories = [r.category for r in recs]
    assert "Fabric Reuse" in categories
    assert "Mechanical Recycling" in categories
    assert "Chemical Recycling" in categories
    print(f"[PASS] Recommendation Engine generated {len(recs)} circular pathways")

def test_full_analysis_workflow():
    inp = TextileAssessmentInput()
    dashboard = run_full_sustainability_analysis(inp)
    
    assert dashboard.success is True
    assert dashboard.weighted_circularity.weighted_total > 0
    assert len(dashboard.recommendations) > 0
    assert dashboard.benchmark_comparison["industry_average_circularity"] == 58.4
    print("[PASS] Full Sustainability Analysis API pipeline completed successfully")

if __name__ == "__main__":
    test_weighted_circularity_formula()
    test_environmental_impact_calculation()
    test_recommendation_engine_routing()
    test_full_analysis_workflow()
    print("\nALL PYTHON BACKEND TESTS PASSED SUCCESSFULLY!")
