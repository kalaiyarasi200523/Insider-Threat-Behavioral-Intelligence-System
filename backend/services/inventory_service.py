"""
Textile Inventory & Analytics Service
Milestone 1 & 4 Core Backend Service
Handles Waste Batch CRUD, Collection Tracking, and Executive KPIs.
"""

import uuid
from datetime import datetime
from typing import List, Dict, Any, Optional
from backend.schemas.inventory import WasteBatchCreate, WasteBatchUpdate, WasteCollectionCreate

INVENTORY_RECORDS: List[Dict[str, Any]] = [
    {
        "id": "BATCH-001",
        "batch_code": "DENIM-101",
        "fabric_name": "Indigo Cotton Denim",
        "material_type": "Indigo Denim (100% Cotton)",
        "blend_ratios": [
            {"fiber": "Cotton", "ratio": 98, "type": "Natural"},
            {"fiber": "Elastane", "ratio": 2, "type": "Synthetic"}
        ],
        "weave_type": "Right-Hand Twill (3x1)",
        "waste_category": "Post-Consumer Apparel",
        "condition": "Excellent",
        "quantity_kg": 1200,
        "color": "Indigo Blue",
        "contamination_score": 5,
        "industrial_grade": "Grade A+ (Premium Mono-Material)",
        "recyclability_score": 95,
        "reuse_score": 95,
        "sustainability_score": 94,
        "circularity_score": 93.7,
        "circularity_category": "Excellent Recovery Potential",
        "co2_savings_kg": 17052,
        "water_savings_liters": 1152960,
        "landfill_reduction_kg": 1200,
        "source": "Global Sorting Center #04",
        "collection_date": "2026-07-20",
        "date_added": "2026-07-20"
    },
    {
        "id": "BATCH-002",
        "batch_code": "POLY-204",
        "fabric_name": "60/40 Poly-Cotton Workwear Scrap",
        "material_type": "Cotton-Poly Blend (60/40)",
        "blend_ratios": [
            {"fiber": "Cotton", "ratio": 60, "type": "Natural"},
            {"fiber": "Polyester", "ratio": 40, "type": "Synthetic"}
        ],
        "weave_type": "Plain Weave 2x2",
        "waste_category": "Pre-Consumer Cutting Scrap",
        "condition": "Good",
        "quantity_kg": 2500,
        "color": "Green / Teal",
        "contamination_score": 10,
        "industrial_grade": "Grade B (Balanced Blend)",
        "recyclability_score": 85,
        "reuse_score": 78,
        "sustainability_score": 82,
        "circularity_score": 81.5,
        "circularity_category": "High Recovery Potential",
        "co2_savings_kg": 29950,
        "water_savings_liters": 1590000,
        "landfill_reduction_kg": 2500,
        "source": "Textile Mill Offcuts #12",
        "collection_date": "2026-07-22",
        "date_added": "2026-07-22"
    },
    {
        "id": "BATCH-003",
        "batch_code": "WOOL-309",
        "fabric_name": "Heavy Ribbed Wool Knitwear",
        "material_type": "Wool / Acrylic Blend",
        "blend_ratios": [
            {"fiber": "Wool", "ratio": 70, "type": "Natural"},
            {"fiber": "Acrylic", "ratio": 30, "type": "Synthetic"}
        ],
        "weave_type": "Ribbed Knit Structure",
        "waste_category": "Post-Consumer Knitwear",
        "condition": "Good",
        "quantity_kg": 850,
        "color": "Brown / Ochre",
        "contamination_score": 12,
        "industrial_grade": "Grade B (Balanced Blend)",
        "recyclability_score": 82,
        "reuse_score": 75,
        "sustainability_score": 80,
        "circularity_score": 79.2,
        "circularity_category": "High Recovery Potential",
        "co2_savings_kg": 10719,
        "water_savings_liters": 613700,
        "landfill_reduction_kg": 850,
        "source": "NGO Collection Depot",
        "collection_date": "2026-07-25",
        "date_added": "2026-07-25"
    },
    {
        "id": "BATCH-004",
        "batch_code": "NYLON-412",
        "fabric_name": "High-Tenacity Nylon Technical Roll",
        "material_type": "Nylon / Spandex Blend",
        "blend_ratios": [
            {"fiber": "Nylon", "ratio": 85, "type": "Synthetic"},
            {"fiber": "Elastane", "ratio": 15, "type": "Synthetic"}
        ],
        "weave_type": "High-Gauge Satin / Filament",
        "waste_category": "Industrial Technical Fabric",
        "condition": "Excellent",
        "quantity_kg": 3000,
        "color": "Dark Blue / Black",
        "contamination_score": 8,
        "industrial_grade": "Grade A (Pure Synthetic)",
        "recyclability_score": 92,
        "reuse_score": 88,
        "sustainability_score": 89,
        "circularity_score": 88.4,
        "circularity_category": "Excellent Recovery Potential",
        "co2_savings_kg": 24600,
        "water_savings_liters": 360000,
        "landfill_reduction_kg": 3000,
        "source": "Automotive Trim Factory",
        "collection_date": "2026-07-28",
        "date_added": "2026-07-28"
    },
    {
        "id": "BATCH-005",
        "batch_code": "HARDWARE-99",
        "fabric_name": "Garment Scrap w/ Zipper Anomaly",
        "material_type": "Mixed Garment Scrap w/ Zipper",
        "blend_ratios": [
            {"fiber": "Cotton", "ratio": 50, "type": "Natural"},
            {"fiber": "Polyester", "ratio": 35, "type": "Synthetic"},
            {"fiber": "Metallic Zipper", "ratio": 15, "type": "Hardware"}
        ],
        "weave_type": "Mixed Construction",
        "waste_category": "Hardware Contaminated Waste",
        "condition": "Contaminated",
        "quantity_kg": 1500,
        "color": "Red / Multicolor",
        "contamination_score": 55,
        "industrial_grade": "Grade D (Contaminated)",
        "recyclability_score": 45,
        "reuse_score": 30,
        "sustainability_score": 42,
        "circularity_score": 41.0,
        "circularity_category": "Limited Recovery Potential",
        "co2_savings_kg": 15180,
        "water_savings_liters": 798000,
        "landfill_reduction_kg": 1500,
        "source": "Garment Dismantling Plant",
        "collection_date": "2026-08-01",
        "date_added": "2026-08-01"
    }
]

COLLECTIONS_DB: List[Dict[str, Any]] = [
    {
        "id": "COL-101",
        "batch_code": "DENIM-101",
        "pickup_location": "Loading Dock #3",
        "collector_name": "EcoLogistics Sorting Truck #4",
        "scheduled_date": "2026-08-16 17:00",
        "status": "Scheduled"
    },
    {
        "id": "COL-102",
        "batch_code": "POLY-204",
        "pickup_location": "Mill Offcut Depot #12",
        "collector_name": "Circular Transport Team B",
        "scheduled_date": "2026-08-18 10:00",
        "status": "Pending"
    }
]

def add_waste_batch(data: WasteBatchCreate) -> Dict[str, Any]:
    batch_id = f"BATCH-{str(uuid.uuid4())[:6].upper()}"
    now_date = datetime.now().strftime("%Y-%m-%d")

    # Compute default scores
    is_natural = any(b.type == "Natural" for b in data.blend_ratios)
    rec_score = max(20.0, min(99.0, 90.0 - data.contamination_score * 0.7))
    reuse_score = 90.0 if data.condition == "Excellent" else (75.0 if data.condition == "Good" else 50.0)
    sus_score = round((rec_score * 0.5 + reuse_score * 0.5), 1)
    circ_score = round((rec_score * 0.35 + reuse_score * 0.20 + 80.0 * 0.20 + 85.0 * 0.15 + (95 - data.contamination_score) * 0.10), 1)

    category = "High Recovery Potential"
    if circ_score >= 85: category = "Excellent Recovery Potential"
    elif circ_score < 55: category = "Moderate Recovery Potential"

    record = {
        "id": batch_id,
        "batch_code": data.batch_code,
        "fabric_name": data.fabric_name,
        "material_type": data.material_type,
        "blend_ratios": [b.dict() for b in data.blend_ratios] if data.blend_ratios else [{"fiber": "Cotton", "ratio": 100, "type": "Natural"}],
        "weave_type": data.weave_type,
        "waste_category": data.waste_category,
        "condition": data.condition,
        "quantity_kg": data.quantity_kg,
        "color": data.color,
        "contamination_score": data.contamination_score,
        "industrial_grade": "Grade A" if rec_score >= 90 else "Grade B",
        "recyclability_score": rec_score,
        "reuse_score": reuse_score,
        "sustainability_score": sus_score,
        "circularity_score": circ_score,
        "circularity_category": category,
        "co2_savings_kg": round(data.quantity_kg * 12.5, 1),
        "water_savings_liters": round(data.quantity_kg * 750, 1),
        "landfill_reduction_kg": data.quantity_kg,
        "source": data.source,
        "collection_date": data.collection_date or now_date,
        "date_added": now_date
    }

    INVENTORY_RECORDS.insert(0, record)
    return record

def get_batch_by_id(batch_id: str) -> Optional[Dict[str, Any]]:
    for r in INVENTORY_RECORDS:
        if r["id"] == batch_id or r["batch_code"].lower() == batch_id.lower():
            return r
    return None

def update_waste_batch(batch_id: str, data: WasteBatchUpdate) -> Optional[Dict[str, Any]]:
    record = get_batch_by_id(batch_id)
    if not record:
        return None

    if data.fabric_name: record["fabric_name"] = data.fabric_name
    if data.material_type: record["material_type"] = data.material_type
    if data.waste_category: record["waste_category"] = data.waste_category
    if data.condition: record["condition"] = data.condition
    if data.quantity_kg:
        record["quantity_kg"] = data.quantity_kg
        record["landfill_reduction_kg"] = data.quantity_kg
        record["co2_savings_kg"] = round(data.quantity_kg * 12.5, 1)
        record["water_savings_liters"] = round(data.quantity_kg * 750, 1)
    if data.color: record["color"] = data.color
    if data.contamination_score is not None: record["contamination_score"] = data.contamination_score
    if data.source: record["source"] = data.source

    return record

def delete_waste_batch(batch_id: str) -> bool:
    for i, r in enumerate(INVENTORY_RECORDS):
        if r["id"] == batch_id or r["batch_code"].lower() == batch_id.lower():
            del INVENTORY_RECORDS[i]
            return True
    return False

def add_collection(data: WasteCollectionCreate) -> Dict[str, Any]:
    col_id = f"COL-{str(uuid.uuid4())[:4].upper()}"
    item = {
        "id": col_id,
        "batch_code": data.batch_code,
        "pickup_location": data.pickup_location,
        "collector_name": data.collector_name,
        "scheduled_date": data.scheduled_date,
        "status": data.status
    }
    COLLECTIONS_DB.insert(0, item)
    return item

def get_collections() -> List[Dict[str, Any]]:
    return COLLECTIONS_DB

def get_filtered_inventory(
    fabric_type: Optional[str] = None,
    waste_category: Optional[str] = None,
    condition: Optional[str] = None,
    source: Optional[str] = None,
    search_query: Optional[str] = None
) -> List[Dict[str, Any]]:
    records = INVENTORY_RECORDS
    if fabric_type and fabric_type != "ALL":
        records = [r for r in records if fabric_type.lower() in r["material_type"].lower()]
    if waste_category and waste_category != "ALL":
        records = [r for r in records if waste_category.lower() in r["waste_category"].lower()]
    if condition and condition != "ALL":
        records = [r for r in records if r["condition"].lower() == condition.lower()]
    if source and source != "ALL":
        records = [r for r in records if source.lower() in r["source"].lower()]
    if search_query:
        q = search_query.lower()
        records = [r for r in records if q in r["batch_code"].lower() or q in r["fabric_name"].lower() or q in r["material_type"].lower()]
    return records

def calculate_executive_kpis(filtered_records: List[Dict[str, Any]]) -> Dict[str, Any]:
    total_batches = len(filtered_records)
    if total_batches == 0:
        return {
            "total_batches": 0, "total_quantity_kg": 0, "recyclable_kg": 0, "reusable_kg": 0,
            "repairable_kg": 0, "upcyclable_kg": 0, "compostable_kg": 0, "hazardous_kg": 0,
            "avg_recyclability": 0, "avg_reuse": 0, "avg_sustainability": 0, "overall_circularity": 0,
            "total_co2_savings_kg": 0, "total_water_savings_liters": 0, "total_landfill_reduction_kg": 0
        }

    total_qty = sum(r["quantity_kg"] for r in filtered_records)
    recyclable = sum(r["quantity_kg"] for r in filtered_records if r["recyclability_score"] >= 75)
    reusable = sum(r["quantity_kg"] for r in filtered_records if r["condition"] in ["Excellent", "Good"])
    repairable = sum(r["quantity_kg"] for r in filtered_records if r["condition"] == "Fair")
    upcyclable = sum(r["quantity_kg"] for r in filtered_records if r["condition"] in ["Good", "Fair"])
    compostable = sum(r["quantity_kg"] * (sum(b["ratio"] for b in r["blend_ratios"] if b["type"] == "Natural") / 100.0) for r in filtered_records)
    hazardous = sum(r["quantity_kg"] for r in filtered_records if r["contamination_score"] > 40)

    avg_recyclability = round(sum(r["recyclability_score"] for r in filtered_records) / total_batches, 1)
    avg_reuse = round(sum(r["reuse_score"] for r in filtered_records) / total_batches, 1)
    avg_sustainability = round(sum(r["sustainability_score"] for r in filtered_records) / total_batches, 1)
    overall_circularity = round(sum(r["circularity_score"] for r in filtered_records) / total_batches, 1)

    co2_total = sum(r["co2_savings_kg"] for r in filtered_records)
    water_total = sum(r["water_savings_liters"] for r in filtered_records)
    landfill_total = sum(r["landfill_reduction_kg"] for r in filtered_records)

    return {
        "total_batches": total_batches,
        "total_quantity_kg": total_qty,
        "recyclable_kg": round(recyclable, 1),
        "reusable_kg": round(reusable, 1),
        "repairable_kg": round(repairable, 1),
        "upcyclable_kg": round(upcyclable, 1),
        "compostable_kg": round(compostable, 1),
        "hazardous_kg": round(hazardous, 1),
        "avg_recyclability": avg_recyclability,
        "avg_reuse": avg_reuse,
        "avg_sustainability": avg_sustainability,
        "overall_circularity": overall_circularity,
        "total_co2_savings_kg": co2_total,
        "total_water_savings_liters": water_total,
        "total_landfill_reduction_kg": landfill_total
    }
