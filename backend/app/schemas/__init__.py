from app.schemas.common import HealthCheck, APIResponse, PaginatedResponse
from app.schemas.destination import (
    DestinationBase,
    DestinationCreate,
    DestinationUpdate,
    DestinationResponse,
)
from app.schemas.tour import TourBase, TourCreate, TourUpdate, TourResponse
from app.schemas.inquiry import InquiryBase, InquiryCreate, InquiryResponse

__all__ = [
    "HealthCheck",
    "APIResponse",
    "PaginatedResponse",
    "DestinationBase",
    "DestinationCreate",
    "DestinationUpdate",
    "DestinationResponse",
    "TourBase",
    "TourCreate",
    "TourUpdate",
    "TourResponse",
    "InquiryBase",
    "InquiryCreate",
    "InquiryResponse",
]
