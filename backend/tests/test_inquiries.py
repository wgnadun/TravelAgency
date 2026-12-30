import pytest
from httpx import AsyncClient
from sqlalchemy import select
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

from app.api.deps import get_db
from app.main import app
from app.models import Base, Inquiry

PAYLOAD = {"full_name": "Test Guest", "email": "guest@example.com", "adults_count": 2}


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.fixture
async def session_factory(tmp_path):
    engine = create_async_engine(f"sqlite+aiosqlite:///{tmp_path / 'test.db'}")
    async with engine.begin() as connection:
        await connection.run_sync(Base.metadata.create_all)
    factory = async_sessionmaker(engine, expire_on_commit=False)

    async def override():
        async with factory() as session:
            yield session

    app.dependency_overrides[get_db] = override
    yield factory
    app.dependency_overrides.clear()
    await engine.dispose()


@pytest.mark.anyio
async def test_inquiry_is_saved(async_client: AsyncClient, session_factory):
    response = await async_client.post("/api/v1/inquiries", json=PAYLOAD)
    assert response.status_code == 201

    async with session_factory() as session:
        saved = (await session.execute(select(Inquiry))).scalars().one()
    assert saved.id == response.json()["id"]
    assert saved.email == PAYLOAD["email"]
    assert saved.status == "pending"


@pytest.mark.anyio
@pytest.mark.parametrize(
    "change",
    [{"full_name": "   "}, {"email": "not-an-email"}, {"adults_count": 0},
     {"travel_date": "2001-01-01"}, {"travel_date": "2099-02-31"}],
)
async def test_invalid_inquiry_is_rejected(async_client: AsyncClient, session_factory, change):
    response = await async_client.post("/api/v1/inquiries", json={**PAYLOAD, **change})
    assert response.status_code == 422


@pytest.mark.anyio
async def test_database_failure_returns_503(async_client: AsyncClient):
    class BrokenSession:
        def add(self, _):
            pass

        async def commit(self):
            raise ConnectionRefusedError

    async def override():
        yield BrokenSession()

    app.dependency_overrides[get_db] = override
    try:
        response = await async_client.post("/api/v1/inquiries", json=PAYLOAD)
    finally:
        app.dependency_overrides.clear()
    assert response.status_code == 503
