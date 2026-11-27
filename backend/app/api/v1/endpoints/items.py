from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.item import ItemCreate, ItemUpdate, ItemResponse
from app.services.item_service import ItemService

router = APIRouter()

def get_item_service(db: Session = Depends(get_db)) -> ItemService:
    return ItemService(db)

@router.get("/", response_model=List[ItemResponse])
def get_items(
    skip: int = 0,
    limit: int = 100,
    service: ItemService = Depends(get_item_service)
):
    """Retrieve list of items."""
    return service.list_items(skip=skip, limit=limit)

@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
def create_item(
    item_in: ItemCreate,
    service: ItemService = Depends(get_item_service)
):
    """Create a new item."""
    return service.create_item(item_in)

@router.get("/{item_id}", response_model=ItemResponse)
def get_item(
    item_id: int,
    service: ItemService = Depends(get_item_service)
):
    """Get item by ID."""
    return service.get_item(item_id)

@router.put("/{item_id}", response_model=ItemResponse)
def update_item(
    item_id: int,
    item_in: ItemUpdate,
    service: ItemService = Depends(get_item_service)
):
    """Update item by ID."""
    return service.update_item(item_id, item_in)

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_item(
    item_id: int,
    service: ItemService = Depends(get_item_service)
):
    """Delete item by ID."""
    service.delete_item(item_id)
