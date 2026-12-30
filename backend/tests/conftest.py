import pytest
from httpx import ASGITransport, AsyncClient
from app.main import app
from app.core.config import settings


@pytest.fixture(autouse=True)
def disable_external_email(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "")


@pytest.fixture
async def async_client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        yield client
