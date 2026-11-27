from typing import List, Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.repositories.item_repository import ItemRepository
from app.schemas.item import ItemCreate, ItemUpdate, ItemResponse

class ItemService:
    """
    Service layer: Encapsulates domain logic, validation rules,
    and external integrations (LLM pipelines, emails, notifications).
    """
    def __init__(self, db: Session):
        self.repo = ItemRepository(db)

    def list_items(self, skip: int = 0, limit: int = 100) -> List[ItemResponse]:
        items = self.repo.get_multi(skip=skip, limit=limit)
        return [ItemResponse.model_validate(item) for item in items]

    def get_item(self, item_id: int) -> ItemResponse:
        item = self.repo.get_by_id(item_id)
        if not item:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Item with ID {item_id} not found"
            )
        return ItemResponse.model_validate(item)

    def create_item(self, item_in: ItemCreate) -> ItemResponse:
        # Example business rule: ensure title is trimmed & sanitized
        item_in.title = item_in.title.strip()
        created_item = self.repo.create(item_in)
        return ItemResponse.model_validate(created_item)

    def update_item(self, item_id: int, item_in: ItemUpdate) -> ItemResponse:
        db_item = self.repo.get_by_id(item_id)
        if not db_item:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Item with ID {item_id} not found"
            )
        updated_item = self.repo.update(db_item, item_in)
        return ItemResponse.model_validate(updated_item)

    def delete_item(self, item_id: int) -> None:
        db_item = self.repo.get_by_id(item_id)
        if not db_item:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Item with ID {item_id} not found"
            )
        self.repo.delete(db_item)
