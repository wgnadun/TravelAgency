from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.deps import get_db
from app.schemas.destination import DestinationResponse

router = APIRouter()


@router.get("", response_model=List[DestinationResponse], summary="List all destinations")
async def list_destinations(db: AsyncSession = Depends(get_db)) -> List[DestinationResponse]:
    """Retrieve all tourism destinations across Sri Lanka."""
    # Placeholder returning empty list until business logic / data seeding is added
    return []
