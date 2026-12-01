from datetime import datetime, timezone
from fastapi import APIRouter
from app.core.config import settings
from app.schemas.common import HealthCheck

router = APIRouter()


@router.get("", response_model=HealthCheck, summary="API Health Check")
async def get_health() -> HealthCheck:
    """Return system health status and environment metadata."""
    return HealthCheck(
        status="ok",
        environment=settings.ENVIRONMENT,
        project=settings.PROJECT_NAME,
        version=settings.VERSION,
        timestamp=datetime.now(timezone.utc),
    )
