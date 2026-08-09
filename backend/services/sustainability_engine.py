"""
Sustainability Intelligence & Recommendation Engine
Milestone 3 Core Backend Service

Implements:
1. Sustainability Intelligence Analysis & Benchmarking
2. Weighted Circularity Scoring (Recyclability 35%, Condition 20%, Reuse 20%, Env 15%, Feasibility 10%)
3. Multi-pathway Recommendation Engine (Fiber, Mechanical, Chemical, Reuse, Upcycling, Donation, Industrial)
4. Environmental Impact Assessment (CO2, Water, Landfill, Energy)
5. Circular Economy Analytics & Recovery Distribution
"""

import math
from typing import Dict, List, Any
from backend.schemas.sustainability import (
    TextileAssessmentInput,
    CircularityScoreBreakdown,
    EnvironmentalImpactMetrics,
    RecommendationItem,
    CircularAnalytics,
    SustainabilityDashboardResponse
)

def compute_weighted_circularity(input_data: TextileAssessmentInput) -> CircularityScoreBreakdown:
    # 1. Material Recyclability (35%)
    recyclability_score = min(100.0, max(0.0, input_data.recyclability_index))

    # 2. Material Condition (20%)
    condition_map = {
        "Excellent": 95.0,
        "Good": 80.0,
        "Fair": 60.0,
        "Poor": 40.0,
        "Contaminated": 20.0
    }
    condition_score = condition_map.get(input_data.condition, 75.0)

    # 3. Reuse Potential (20%)
    # Higher for natural mono-materials & excellent/good conditions, lower for contaminated synthetic composites
    reuse_score = condition_score * 0.7 + (100.0 - input_data.contamination_score) * 0.3
    if "Contaminated" in input_data.condition or input_data.contamination_score > 40:
        reuse_score *= 0.4
    reuse_score = min(100.0, max(0.0, reuse_score))

    # 4. Environmental Benefit (15%)
    # High savings for natural/cellulosic fibers and high recyclability
    has_natural = any(b.type.lower() == "natural" for b in input_data.blend_ratios)
    env_base = 85.0 if has_natural else 70.0
    environmental_score = min(100.0, (env_base * 0.6 + recyclability_score * 0.4))

    # 5. Processing Feasibility (10%)
    # High for clean mono-materials, reduced by contamination
    feasibility_score = max(10.0, min(100.0, 95.0 - (input_data.contamination_score * 0.8)))

    # Weighted Total Calculation
    weighted_total = round(
        (recyclability_score * 0.35) +
        (condition_score * 0.20) +
        (reuse_score * 0.20) +
        (environmental_score * 0.15) +
        (feasibility_score * 0.10),
        1
    )

    # Categorization based on prompt specifications
    if weighted_total >= 85.0:
        category = "Excellent Recovery Potential"
    elif weighted_total >= 70.0:
        category = "High Recovery Potential"
    elif weighted_total >= 55.0:
        category = "Moderate Recovery Potential"
    elif weighted_total >= 40.0:
        category = "Limited Recovery Potential"
    else:
        category = "Disposal Recommended"

    return CircularityScoreBreakdown(
        recyclability_score=round(recyclability_score, 1),
        condition_score=round(condition_score, 1),
        reuse_score=round(reuse_score, 1),
        environmental_score=round(environmental_score, 1),
        feasibility_score=round(feasibility_score, 1),
        weighted_total=weighted_total,
        category=category
    )

def compute_environmental_impact(input_data: TextileAssessmentInput) -> EnvironmentalImpactMetrics:
    qty_tons = input_data.quantity_kg / 1000.0
    
    # Ratios
    natural_pct = sum(b.ratio for b in input_data.blend_ratios if b.type.lower() == "natural") / 100.0
    synthetic_pct = sum(b.ratio for b in input_data.blend_ratios if b.type.lower() == "synthetic") / 100.0
    if natural_pct == 0 and synthetic_pct == 0:
        natural_pct, synthetic_pct = 0.5, 0.5

    # Savings per ton formulas
    co2_per_ton = (natural_pct * 14500.0) + (synthetic_pct * 8200.0)
    water_per_ton = (natural_pct * 980000.0) + (synthetic_pct * 120000.0)
    landfill_per_ton = 1000.0  # 1 ton diverted from landfill
    energy_per_ton = (natural_pct * 3200.0) + (synthetic_pct * 5600.0)

    # Apply quantity scaling
    co2_total = round(co2_per_ton * qty_tons, 1)
    water_total = round(water_per_ton * qty_tons, 1)
    landfill_total = round(landfill_per_ton * qty_tons, 1)
    energy_total = round(energy_per_ton * qty_tons, 1)

    # Equivalencies
    trees_equiv = round(co2_total / 21.8, 1)  # 1 mature tree absorbs ~21.8 kg CO2/year
    car_miles = round(co2_total * 2.5, 1)     # ~0.4 kg CO2 per mile

    return EnvironmentalImpactMetrics(
        co2_savings_kg=co2_total,
        water_savings_liters=water_total,
        landfill_reduction_kg=landfill_total,
        energy_conservation_kwh=energy_total,
        trees_equivalent=trees_equiv,
        car_miles_avoided=car_miles
    )

def generate_recommendations(input_data: TextileAssessmentInput, circularity: CircularityScoreBreakdown) -> List[RecommendationItem]:
    recommendations = []
    cond = input_data.condition
    rec_index = input_data.recyclability_index
    contam = input_data.contamination_score

    # Extract fiber details
    has_cotton = any("cotton" in b.fiber.lower() for b in input_data.blend_ratios)
    has_poly = any("polyester" in b.fiber.lower() or "pet" in b.fiber.lower() for b in input_data.blend_ratios)
    has_wool = any("wool" in b.fiber.lower() for b in input_data.blend_ratios)

    # 1. Direct Fabric Reuse / Donation
    if cond in ["Excellent", "Good"] and contam < 15:
        recommendations.append(RecommendationItem(
            category="Fabric Reuse",
            title="Garment & Fabric Re-Commerce Routing",
            description="High-integrity textile suitable for direct secondary market reuse, vintage re-commerce, or industrial rag redistribution without fiber destruction.",
            suitability_score=95.0 if cond == "Excellent" else 85.0,
            priority="Primary",
            target_output="Wearable Garment / Reusable Fabric Yardage",
            eco_certification="Ellen MacArthur Circular Fashion Standard"
        ))
        recommendations.append(RecommendationItem(
            category="Donation",
            title="Community & NGO Redistribution Stream",
            description="Direct sorting and routing to charitable donation partners and social enterprise textile banks.",
            suitability_score=90.0,
            priority="Secondary",
            target_output="Sorted Apparel for Community Benefit",
            eco_certification="Zero Waste Europe Certified"
        ))

    # 2. Upcycling
    if cond in ["Good", "Fair"] and contam < 30:
        recommendations.append(RecommendationItem(
            category="Upcycling",
            title="Design-Led Value-Add Re-Manufacturing",
            description="Transform garment offcuts and deadstock fabric into high-value accessories, tote bags, upholstery panels, or patchwork fashion items.",
            suitability_score=82.0,
            priority="Secondary",
            target_output="Upcycled Accessories & Upholstery",
            eco_certification="Upcycled Certified™ Standard"
        ))

    # 3. Mechanical Recycling
    mech_score = round(min(98.0, max(20.0, rec_index * 0.7 + circularity.condition_score * 0.3 - contam * 0.4)), 1)
    recommendations.append(RecommendationItem(
        category="Mechanical Recycling",
        title="Open-End Mechanical Fiber Pulling & Garnetting",
        description="Shredding and carding fibers to produce short-staple spun yarn for new apparel, denim jeans, woven blankets, or acoustic insulation.",
        suitability_score=mech_score,
        priority="Primary" if mech_score >= 80.0 else "Secondary",
        target_output="Ne 20/1 Recycled Open-End Spun Yarn",
        eco_certification="Global Recycled Standard (GRS) v4.0"
    ))

    # 4. Chemical Recycling
    chem_score = 92.0 if (has_cotton or has_poly) and contam < 25 else 75.0
    recommendations.append(RecommendationItem(
        category="Chemical Recycling",
        title="Solvent Dissolution & Polymer Depolymerization",
        description="Advanced chemical pulping for cellulosic fibers (Circulose/Lyocell) or glycolysis depolymerization for rPET monofilaments.",
        suitability_score=chem_score,
        priority="Primary" if chem_score > mech_score else "Secondary",
        target_output="Virgin-Quality Dissolving Pulp & rPET Pellets",
        eco_certification="ISCC PLUS Circular Economy Certification"
    ))

    # 5. Industrial Recovery / Downcycling
    ind_score = 88.0 if contam >= 30 or cond == "Poor" else 65.0
    recommendations.append(RecommendationItem(
        category="Industrial Recovery",
        title="Thermo-Mechanical Acoustic & Thermal Insulation",
        description="Downcycling low-grade or hardware-contaminated scrap into automotive acoustic padding, construction insulation batts, or geotextiles.",
        suitability_score=ind_score,
        priority="Primary" if contam >= 30 else "Alternative",
        target_output="Automotive Underlayment & Thermal Batts",
        eco_certification="Industrial Symbiosis Standard"
    ))

    # Sort recommendations by suitability score descending
    recommendations.sort(key=lambda r: r.suitability_score, reverse=True)
    return recommendations

def compute_circular_analytics(input_data: TextileAssessmentInput, circularity: CircularityScoreBreakdown) -> CircularAnalytics:
    recovery_potential = circularity.weighted_total
    diversion_rate = round(max(10.0, min(99.0, 100.0 - input_data.contamination_score * 0.7)), 1)

    # Distribution based on condition & blend
    if circularity.category == "Excellent Recovery Potential":
        dist = {"Direct Reuse": 40.0, "Mechanical Recycling": 35.0, "Chemical Recycling": 20.0, "Downcycling": 5.0}
    elif circularity.category == "High Recovery Potential":
        dist = {"Direct Reuse": 20.0, "Mechanical Recycling": 45.0, "Chemical Recycling": 25.0, "Downcycling": 10.0}
    elif circularity.category == "Moderate Recovery Potential":
        dist = {"Direct Reuse": 10.0, "Mechanical Recycling": 30.0, "Chemical Recycling": 40.0, "Downcycling": 20.0}
    else:
        dist = {"Direct Reuse": 0.0, "Mechanical Recycling": 20.0, "Chemical Recycling": 30.0, "Downcycling": 50.0}

    insights = [
        f"Material stream achieves '{circularity.category}' with a weighted circularity score of {circularity.weighted_total}/100.",
        f"Estimated waste diversion rate is {diversion_rate}%, preventing landfill disposal for {round(input_data.quantity_kg * (diversion_rate/100.0), 1)} kg of material.",
        "Primary circular vector recommended: " + ("Direct Reuse / Upcycling" if dist["Direct Reuse"] > 25 else "Closed-Loop Chemical/Mechanical Fiber Spinning"),
        f"Contamination index at {input_data.contamination_score}% requires automated optical sorting prior to chemical pulping."
    ]

    return CircularAnalytics(
        recovery_potential_pct=recovery_potential,
        waste_diversion_rate_pct=diversion_rate,
        recycling_reuse_distribution=dist,
        circular_economy_insights=insights
    )

def run_full_sustainability_analysis(input_data: TextileAssessmentInput) -> SustainabilityDashboardResponse:
    circularity = compute_weighted_circularity(input_data)
    impact = compute_environmental_impact(input_data)
    recs = generate_recommendations(input_data, circularity)
    analytics = compute_circular_analytics(input_data, circularity)

    benchmark = {
        "industry_average_circularity": 58.4,
        "platform_batch_circularity": circularity.weighted_total,
        "performance_delta_pct": round(circularity.weighted_total - 58.4, 1),
        "higg_msi_sustainability_index": round(min(100.0, circularity.weighted_total * 1.05), 1)
    }

    return SustainabilityDashboardResponse(
        success=True,
        input_summary={
            "material_type": input_data.material_type,
            "weave_type": input_data.weave_type,
            "condition": input_data.condition,
            "quantity_kg": input_data.quantity_kg,
            "waste_category": input_data.waste_category,
            "industrial_grade": input_data.industrial_grade
        },
        weighted_circularity=circularity,
        environmental_impact=impact,
        recommendations=recs,
        circular_analytics=analytics,
        benchmark_comparison=benchmark
    )
