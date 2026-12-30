"""Review saved enquiries from a trusted terminal, without a public admin route."""

import argparse
import asyncio
import os
from pathlib import Path

from sqlalchemy import select


async def manage(args: argparse.Namespace) -> None:
    from app.db.session import AsyncSessionLocal, engine
    from app.models import Inquiry

    try:
        async with AsyncSessionLocal() as session:
            if args.reference:
                item = await session.get(Inquiry, args.reference)
                if not item:
                    raise SystemExit("Unknown enquiry reference")
                if args.status:
                    item.status = args.status
                    await session.commit()
                for key in Inquiry.__table__.columns.keys():
                    print(key, ascii(getattr(item, key)))
                return

            query = select(Inquiry).order_by(Inquiry.created_at.desc()).limit(args.limit)
            for item in (await session.scalars(query)).all():
                print(item.id, item.created_at, item.status, ascii(item.tour_interest))
    finally:
        await engine.dispose()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reference", nargs="?")
    parser.add_argument("--status", choices=["pending", "contacted", "quoted", "confirmed", "closed"])
    parser.add_argument("--limit", type=int, default=25)
    parser.add_argument("--local", action="store_true", help="Use dev.py's local database")
    args = parser.parse_args()
    if args.status and not args.reference:
        parser.error("--status needs a reference")

    os.chdir(Path(__file__).resolve().parent)
    os.environ["DEBUG"] = "False"
    if args.local:
        os.environ["DATABASE_URL"] = "sqlite+aiosqlite:///./local-travel.db"
    asyncio.run(manage(args))
