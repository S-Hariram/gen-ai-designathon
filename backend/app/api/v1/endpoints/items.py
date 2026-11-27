from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.common import ApiResponse
from app.schemas.item import ItemCreate, ItemUpdate, ItemResponse
from app.services.item_service import ItemService

router = APIRouter()

def get_item_service(db: Session = Depends(get_db)) -> ItemService:
    return ItemService(db)

@router.get("/", response_model=ApiResponse[List[ItemResponse]])
def get_items(
    skip: int = 0,
    limit: int = 100,
    service: ItemService = Depends(get_item_service)
):
    """Retrieve list of items with unified ApiResponse envelope."""
    items = service.list_items(skip=skip, limit=limit)
    return ApiResponse(
        data=items,
        message=f"Retrieved {len(items)} items"
    )

@router.post("/", response_model=ApiResponse[ItemResponse], status_code=status.HTTP_201_CREATED)
def create_item(
    item_in: ItemCreate,
    service: ItemService = Depends(get_item_service)
):
    """Create a new item with unified ApiResponse envelope."""
    created_item = service.create_item(item_in)
    return ApiResponse(
        data=created_item,
        message="Item created successfully"
    )

@router.get("/{item_id}", response_model=ApiResponse[ItemResponse])
def get_item(
    item_id: int,
    service: ItemService = Depends(get_item_service)
):
    """Get item by ID with unified ApiResponse envelope."""
    item = service.get_item(item_id)
    return ApiResponse(
        data=item,
        message="Item retrieved successfully"
    )

@router.put("/{item_id}", response_model=ApiResponse[ItemResponse])
def update_item(
    item_id: int,
    item_in: ItemUpdate,
    service: ItemService = Depends(get_item_service)
):
    """Update item by ID with unified ApiResponse envelope."""
    updated = service.update_item(item_id, item_in)
    return ApiResponse(
        data=updated,
        message="Item updated successfully"
    )

@router.delete("/{item_id}", response_model=ApiResponse[None])
def delete_item(
    item_id: int,
    service: ItemService = Depends(get_item_service)
):
    """Delete item by ID with unified ApiResponse envelope."""
    service.delete_item(item_id)
    return ApiResponse(
        data=None,
        message=f"Item {item_id} deleted successfully"
    )
