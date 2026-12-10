import argparse
import sys

from app.core.config import get_settings
from app.core.db import SessionLocal
from app.seed.runner import resolve, run_seeders
from app.seed.seeder import SeedError


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="python -m app.seed",
        description="Siembra datos de desarrollo. No corre en producción.",
    )
    parser.add_argument("--class", dest="seeder_class", default=None)
    args = parser.parse_args(argv)

    if get_settings().environment.strip().lower() == "production":
        print("la siembra solo corre en desarrollo", file=sys.stderr)
        return 1

    try:
        seeders = resolve(args.seeder_class)
    except SeedError as exc:
        print(str(exc), file=sys.stderr)
        return 1

    with SessionLocal() as db:
        try:
            run_seeders(db, seeders)
        except SeedError as exc:
            db.rollback()
            print(str(exc), file=sys.stderr)
            return 1
        except Exception:
            db.rollback()
            raise
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
