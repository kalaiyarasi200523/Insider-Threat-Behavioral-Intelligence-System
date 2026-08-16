"""
FastAPI Inventory & Waste Batch Management Routes (Milestone 1 Core API)
Exposes Waste Batch CRUD, Collection tracking, and Source monitoring endpoints.
"""

from fastapi import APIRouter, HTTPException, Query, Depends
from typing import Optional, List, Dict, Any
from backend.schemas.inventory import WasteBatchCreate, WasteBatchUpdate, WasteCollectionCreate
from backend.services.inventory_service import (
    add_waste_batch,
    get_batch_by_id,
    update_waste_batch,
    delete_waste_batch,
    add_collection,
    get_collections,
    get_filtered_inventory
)

router = APIRouter(prefix="/api/inventory", tags=["Textile Waste Inventory & Batches"])

@router.get("/batches")
def get_batches(
    fabric_type: Optional[str] = Query("ALL"),
    waste_category: Optional[str] = Query("ALL"),
    condition: Optional[str] = Query("ALL"),
    source: Optional[str] = Query("ALL"),
    search_query: Optional[str] = Query("")
):
    """
    Retrieves filtered waste batch inventory list.
    """
    return get_filtered_inventory(
        fabric_type=fabric_type,
        waste_category=waste_category,
        condition=condition,
        source=source,
        search_query=search_query
    )

@router.post("/batches")
def create_batch(data: WasteBatchCreate):
    """
    Registers a new textile waste batch in the inventory.
    """
    try:
        return add_waste_batch(data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/batches/{batch_id}")
def get_batch_details(batch_id: str):
    """
    Retrieves specific waste batch details.
    """
    batch = get_batch_by_id(batch_id)
    if not batch:
        raise HTTPException(status_code=404, detail="Waste batch not found.")
    return batch

@router.put("/batches/{batch_id}")
def update_batch(batch_id: str, data: WasteBatchUpdate):
    """
    Updates an existing waste batch record.
    """
    updated = update_waste_batch(batch_id, data)
    if not updated:
        raise HTTPException(status_code=404, detail="Waste batch not found.")
    return updated

@router.delete("/batches/{batch_id}")
def delete_batch(batch_id: str):
    """
    Deletes a waste batch record.
    """
    success = delete_waste_batch(batch_id)
    if not success:
        raise HTTPException(status_code=404, detail="Waste batch not found.")
    return {"status": "success", "deleted_id": batch_id}

@router.get("/collections")
def list_collections():
    """
    Retrieves waste collection schedules & pickup tracking records.
    """
    return get_collections()

@router.post("/collections")
def create_collection(data: WasteCollectionCreate):
    """
    Schedules a new waste collection pickup.
    """
    return add_collection(data)
