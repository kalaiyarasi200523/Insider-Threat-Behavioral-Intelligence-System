"""
Textile Dataset Foundation Service (Milestone 1 Core)
Manages Textile Image & Benchmark Dataset Foundations:
- TIPS Textile Image Dataset
- DeepFashion / Fashion-MNIST Mapping
- Fabric Image Dataset
- Sustainable Fashion Dataset
"""

from typing import List, Dict, Any, Optional

DATASET_METADATA: List[Dict[str, Any]] = [
    {
        "name": "TIPS Textile Image Dataset",
        "category": "Fiber & Weave Microstructure",
        "sample_count": 1250,
        "supported_fields": ["fiber_ratio", "weave_pattern", "edge_density", "spectrogram_peak"],
        "description": "High-resolution micro-spectroscopy textile image dataset for automated fiber ratio and Sobel edge density extraction.",
        "sample_records": [
            {"id": "TIPS-01", "material": "100% Cotton Denim", "weave": "Twill 3x1", "color": "Indigo", "edge_density": 29.5},
            {"id": "TIPS-02", "material": "60/40 Poly-Cotton", "weave": "Plain 2x2", "color": "Teal Green", "edge_density": 22.1}
        ]
    },
    {
        "name": "DeepFashion & Fashion-MNIST Mapping",
        "category": "Garment Classification & Condition",
        "sample_count": 5000,
        "supported_fields": ["category_name", "condition_grade", "hardware_anomaly", "garment_type"],
        "description": "Garment classification dataset for post-consumer textile condition grading and defect detection.",
        "sample_records": [
            {"id": "DF-101", "garment": "Denim Jeans", "category": "Post-Consumer Apparel", "condition": "Excellent"},
            {"id": "DF-102", "garment": "Knit Sweater", "category": "Post-Consumer Knitwear", "condition": "Good"}
        ]
    },
    {
        "name": "Sustainable Fashion & Circular LCA Dataset",
        "category": "Environmental Offsets & Circularity",
        "sample_count": 850,
        "supported_fields": ["co2_per_kg", "water_per_kg", "landfill_diversion_rate", "recyclability_tier"],
        "description": "HIGG MSI & ISO 14044 Life Cycle Assessment dataset for environmental offset calculation.",
        "sample_records": [
            {"id": "LCA-01", "material": "Cellulosic Cotton", "co2_factor": 14.5, "water_factor": 980.0},
            {"id": "LCA-02", "material": "PET Polyester", "co2_factor": 8.2, "water_factor": 120.0}
        ]
    }
]

def get_all_datasets() -> List[Dict[str, Any]]:
    return DATASET_METADATA

def get_dataset_by_name(name: str) -> Optional[Dict[str, Any]]:
    for d in DATASET_METADATA:
        if name.lower() in d["name"].lower():
            return d
    return None
