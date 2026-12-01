from fastapi import APIRouter
from app.api.v1.endpoints import destinations, health, inquiries, tours

api_router = APIRouter()

api_router.include_router(health.router, prefix="/health", tags=["Health"])
api_router.include_router(destinations.router, prefix="/destinations", tags=["Destinations"])
api_router.include_router(tours.router, prefix="/tours", tags=["Tours"])
api_router.include_router(inquiries.router, prefix="/inquiries", tags=["Inquiries"])
