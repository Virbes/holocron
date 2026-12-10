from sqlalchemy.orm import Session

from app.seed.registry import SEEDERS
from app.seed.seeder import Seeder, SeedError


def resolve(class_name: str | None) -> list[Seeder]:
    if class_name is None or not class_name.strip():
        return [seeder() for seeder in SEEDERS]
    wanted = class_name.strip()
    for seeder in SEEDERS:
        if seeder.__name__ == wanted:
            return [seeder()]
    available = ", ".join(seeder.__name__ for seeder in SEEDERS)
    raise SeedError(f"no existe el seeder {wanted}. Disponibles: {available}")


def run_seeders(db: Session, seeders: list[Seeder]) -> None:
    for seeder in seeders:
        seeder.run(db)
    db.commit()
