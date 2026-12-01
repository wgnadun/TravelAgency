from datetime import datetime
from typing import List
from pydantic import BaseModel, ConfigDict, Field


class TourBase(BaseModel):
    slug: str = Field(..., max_length=150)
    title: str = Field(..., max_length=255)
    subtitle: str | None = None
    category: str = Field(..., max_length=80)
    duration_days: int = Field(..., ge=1)
    duration_nights: int = Field(..., ge=0)
    starting_price_usd: int = Field(..., ge=0)
    overview: str
    highlights: List[str] = Field(default_factory=list)
    cover_image_url: str | None = None
    is_featured: bool = False
    is_customizable: bool = True


class TourCreate(TourBase):
    pass


class TourUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    subtitle: str | None = None
    category: str | None = None
    duration_days: int | None = None
    duration_nights: int | None = None
    starting_price_usd: int | None = None
    overview: str | None = None
    highlights: List[str] | None = None
    cover_image_url: str | None = None
    is_featured: bool | None = None
    is_customizable: bool | None = None


class TourResponse(TourBase):
    id: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
