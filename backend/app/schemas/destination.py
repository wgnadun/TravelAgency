from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class DestinationBase(BaseModel):
    slug: str = Field(..., max_length=120)
    name: str = Field(..., max_length=255)
    region: str = Field(..., max_length=100)
    tagline: str | None = None
    description: str | None = None
    cover_image_url: str | None = None
    is_featured: bool = False


class DestinationCreate(DestinationBase):
    pass


class DestinationUpdate(BaseModel):
    slug: str | None = None
    name: str | None = None
    region: str | None = None
    tagline: str | None = None
    description: str | None = None
    cover_image_url: str | None = None
    is_featured: bool | None = None


class DestinationResponse(DestinationBase):
    id: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
