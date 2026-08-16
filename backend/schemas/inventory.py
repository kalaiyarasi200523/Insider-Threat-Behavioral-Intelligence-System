from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class FiberBlendItem(BaseModel):
    fiber: str
    ratio: float
    type: str = "Natural"  # Natural, Synthetic, Hardware

class WasteBatchCreate(BaseModel):
    batch_code: str = Field(..., description="Unique Batch Identifier e.g. DENIM-105")
    fabric_name: str = Field(..., description="Fabric / Garment Name")
    material_type: str = Field(..., description="Primary Material Type")
    blend_ratios: List[FiberBlendItem] = Field(default_factory=list)
    weave_type: str = Field(default="Plain Weave")
    waste_category: str = Field(..., description="Waste Stream Category")
    condition: str = Field(default="Good", description="Condition: Excellent, Good, Fair, Poor, Contaminated")
    quantity_kg: float = Field(..., gt=0, description="Quantity in kilograms")
    color: str = Field(default="Blue / Indigo")
    contamination_score: float = Field(default=10.0, ge=0, le=100)
    source: str = Field(default="Global Sorting Center #04")
    collection_date: Optional[str] = None

class WasteBatchUpdate(BaseModel):
    fabric_name: Optional[str] = None
    material_type: Optional[str] = None
    waste_category: Optional[str] = None
    condition: Optional[str] = None
    quantity_kg: Optional[float] = None
    color: Optional[str] = None
    contamination_score: Optional[float] = None
    source: Optional[str] = None

class WasteCollectionCreate(BaseModel):
    batch_code: str
    pickup_location: str
    collector_name: str
    scheduled_date: str
    status: str = "Scheduled"  # Scheduled, Pending, Completed
