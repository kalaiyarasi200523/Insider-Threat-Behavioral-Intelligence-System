"""
FastAPI Routes for Milestone 3 Sustainability Intelligence
Exposes REST API endpoints for frontend consumption.
"""

from fastapi import APIRouter, HTTPException, Depends
from backend.schemas.sustainability import (
    TextileAssessmentInput,
    SustainabilityDashboardResponse,
    CircularityScoreBreakdown,
    EnvironmentalImpactMetrics,
    RecommendationItem,
    CircularAnalytics
)
from backend.services.sustainability_engine import (
    run_full_sustainability_analysis,
    compute_weighted_circularity,
    compute_environmental_impact,
    generate_recommendations,
    compute_circular_analytics
)
from typing import List

router = APIRouter(prefix="/api", tags=["Sustainability Intelligence & Recommendations"])

@router.post("/sustainability/analysis", response_model=SustainabilityDashboardResponse)
def analyze_sustainability(input_data: TextileAssessmentInput):
    """
    Analyzes textile waste information and produces sustainability metrics,
    weighted circularity score, environmental offsets, and recommendations.
    """
    try:
        return run_full_sustainability_analysis(input_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/recommendations", response_model=List[RecommendationItem])
def get_recommendations(input_data: TextileAssessmentInput):
    """
    Generates multi-vector recycling and circular reuse recommendations.
    """
    try:
        circularity = compute_weighted_circularity(input_data)
        return generate_recommendations(input_data, circularity)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/environmental-impact", response_model=EnvironmentalImpactMetrics)
def get_environmental_impact(input_data: TextileAssessmentInput):
    """
    Calculates CO2 savings, water savings, landfill diversion, and energy conservation.
    """
    try:
        return compute_environmental_impact(input_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/circular-economy/analytics", response_model=CircularAnalytics)
def get_circular_analytics(input_data: TextileAssessmentInput):
    """
    Calculates material recovery potential and recycling/reuse distribution.
    """
    try:
        circularity = compute_weighted_circularity(input_data)
        return compute_circular_analytics(input_data, circularity)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/sustainability/dashboard", response_model=SustainabilityDashboardResponse)
def get_default_sustainability_dashboard():
    """
    Returns default sample benchmark sustainability dashboard analytics.
    """
    default_input = TextileAssessmentInput()
    return run_full_sustainability_analysis(default_input)

@router.post("/sustainability/dashboard", response_model=SustainabilityDashboardResponse)
def post_sustainability_dashboard(input_data: TextileAssessmentInput):
    """
    Returns complete sustainability dashboard analytics for the provided textile batch input.
    """
    return run_full_sustainability_analysis(input_data)
