"""Run the API locally with an isolated SQLite file and no external services."""

import os
from pathlib import Path

import uvicorn
from alembic import command
from alembic.config import Config


def main() -> None:
    os.chdir(Path(__file__).resolve().parent)
    os.environ["DATABASE_URL"] = "sqlite+aiosqlite:///./local-travel.db"
    os.environ["SMTP_HOST"] = ""
    os.environ["DEBUG"] = "False"
    os.environ["ENVIRONMENT"] = "development"
    command.upgrade(Config("alembic.ini"), "head")
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000)


if __name__ == "__main__":
    main()
