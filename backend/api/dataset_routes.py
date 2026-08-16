"""
FastAPI Dataset Foundation Endpoints (Milestone 1 Core API)
Exposes textile dataset metadata and sample records.
"""

from fastapi import APIRouter, HTTPException
from typing import Optional, List, Dict, Any
from backend.services.dataset_service import get_all_datasets, get_dataset_by_name

router = APIRouter(prefix="/api/dataset", tags=["Textile Dataset Foundation"])

@router.get("/info")
def get_dataset_info():
    """
    Retrieves integrated textile image & LCA dataset metadata.
    """
    return get_all_datasets()

@router.get("/info/{dataset_name}")
def get_single_dataset(dataset_name: str):
    """
    Retrieves specific dataset foundation mapping details.
    """
    data = get_dataset_by_name(dataset_name)
    if not data:
        raise HTTPException(status_code=404, detail="Dataset mapping not found.")
    return data
