from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class FiberBlend(BaseModel):
    fiber: str
    ratio: float
    type: str  # "Natural", "Synthetic", "Hardware", etc.
    color: Optional[str] = "#10b981"

class TextileAssessmentInput(BaseModel):
    material_type: str = Field(default="Cotton-Poly Blend", description="Primary material name")
    blend_ratios: List[FiberBlend] = Field(default_factory=list)
    weave_type: str = Field(default="Plain Weave", description="Structure pattern")
    condition: str = Field(default="Good", description="Condition grade: Excellent, Good, Fair, Poor, Contaminated")
    quantity_kg: float = Field(default=1000.0, description="Waste batch quantity in kilograms")
    recyclability_index: float = Field(default=85.0, description="Recyclability score (0-100)")
    contamination_score: float = Field(default=10.0, description="Contamination percentage (0-100)")
    waste_category: Optional[str] = "Pre-Consumer Cutting Scrap"
    industrial_grade: Optional[str] = "Grade B"

class CircularityScoreBreakdown(BaseModel):
    recyclability_score: float
    condition_score: float
    reuse_score: float
    environmental_score: float
    feasibility_score: float
    weighted_total: float
    category: str  # "Excellent Recovery Potential", "High Recovery Potential", etc.

class EnvironmentalImpactMetrics(BaseModel):
    co2_savings_kg: float
    water_savings_liters: float
    landfill_reduction_kg: float
    energy_conservation_kwh: float
    trees_equivalent: float
    car_miles_avoided: float

class RecommendationItem(BaseModel):
    category: str  # "Fiber Recycling", "Mechanical Recycling", "Chemical Recycling", "Fabric Reuse", "Upcycling", "Donation", "Industrial Recovery"
    title: str
    description: str
    suitability_score: float  # 0-100
    priority: str  # "Primary", "Secondary", "Alternative"
    target_output: str
    eco_certification: str

class CircularAnalytics(BaseModel):
    recovery_potential_pct: float
    waste_diversion_rate_pct: float
    recycling_reuse_distribution: Dict[str, float]
    circular_economy_insights: List[str]

class SustainabilityDashboardResponse(BaseModel):
    success: bool = True
    input_summary: Dict[str, Any]
    weighted_circularity: CircularityScoreBreakdown
    environmental_impact: EnvironmentalImpactMetrics
    recommendations: List[RecommendationItem]
    circular_analytics: CircularAnalytics
    benchmark_comparison: Dict[str, Any]
