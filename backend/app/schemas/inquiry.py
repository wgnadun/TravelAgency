from datetime import date, datetime, timedelta, timezone
from pydantic import BaseModel, ConfigDict, Field, field_validator


class InquiryBase(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    full_name: str = Field(..., min_length=1, max_length=255)
    email: str = Field(..., max_length=255, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    phone: str | None = Field(None, max_length=50)
    country: str | None = Field(None, max_length=100)
    travel_date: str | None = Field(None, max_length=50)
    adults_count: int = Field(default=2, ge=1, le=100)
    children_count: int = Field(default=0, ge=0, le=100)
    tour_interest: str | None = Field(None, max_length=255)
    budget_range: str | None = Field(None, max_length=100)
    message: str | None = Field(None, max_length=5000)


class InquiryCreate(InquiryBase):
    @field_validator("travel_date")
    @classmethod
    def validate_travel_date(cls, value: str | None) -> str | None:
        if not value:
            return None
        day = date.fromisoformat(value)
        today = datetime.now(timezone(timedelta(hours=5, minutes=30))).date()
        if day.isoformat() != value or day < today:
            raise ValueError("Choose today or a future date in YYYY-MM-DD format")
        return value


class InquiryResponse(InquiryBase):
    id: str
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class InquiryReceipt(BaseModel):
    id: str
    status: str
    message: str
