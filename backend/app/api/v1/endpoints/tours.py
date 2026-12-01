from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.deps import get_db
from app.schemas.tour import TourResponse

router = APIRouter()


@router.get("", response_model=List[TourResponse], summary="List curated tour packages")
async def list_tours(db: AsyncSession = Depends(get_db)) -> List[TourResponse]:
    """Retrieve all curated Sri Lanka tour itineraries."""
    # Placeholder returning empty list until business logic / data seeding is added
    return []
