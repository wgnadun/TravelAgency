import logging

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db
from app.models.inquiry import Inquiry
from app.repositories.base import BaseRepository
from app.services.notifications import notify_inquiry
from app.schemas.inquiry import InquiryCreate, InquiryReceipt

router = APIRouter()
logger = logging.getLogger(__name__)
repository = BaseRepository(Inquiry)


@router.post(
    "",
    response_model=InquiryReceipt,
    status_code=status.HTTP_201_CREATED,
    summary="Submit travel inquiry or tailor-made trip request",
)
async def submit_inquiry(
    inquiry_in: InquiryCreate,
    background: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
) -> InquiryReceipt:
    """Store a customer travel inquiry for follow-up."""
    try:
        inquiry = await repository.create(db, obj_in=inquiry_in)
    except Exception as exc:
        # Driver connection errors are not always SQLAlchemyError subclasses.
        logger.error("Could not save inquiry: %s", type(exc).__name__)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Inquiries cannot be saved right now. Please try again later.",
        ) from exc
    background.add_task(notify_inquiry, inquiry.id, inquiry.email)
    return InquiryReceipt(
        id=inquiry.id,
        status="received",
        message="Thank you. Our concierge will be in touch shortly.",
    )
