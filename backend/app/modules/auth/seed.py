"""Cuentas de desarrollo. Si el correo ya existe, no se toca."""

from dataclasses import dataclass

from sqlalchemy.orm import Session

from app.modules.auth.factories import make_user
from app.modules.auth.models import UserType
from app.modules.auth.repository import find_by_email, find_by_username
from app.seed.seeder import Seeder, SeedError

SEED_PASSWORD = "12344321"

# Volumen inventado. Los correos no cambian entre corridas: participante-01@example.com.
FACTORY_PARTICIPANTS = 10
FACTORY_ORGANIZERS = 2


@dataclass(frozen=True)
class SeedAccount:
    email: str
    password: str
    username: str
    firstname: str
    lastname: str
    user_type: UserType
    gender: str = "male"


def development_accounts() -> list[SeedAccount]:
    return [
        SeedAccount(
            email="juvevirbes@outlook.com",
            password=SEED_PASSWORD,
            username="JuVader",
            firstname="Juve",
            lastname="Virbes",
            user_type=UserType.SUPERADMIN,
        ),
        SeedAccount(
            email="francisco.virbes.457@gmail.com",
            password=SEED_PASSWORD,
            username="Virbesz",
            firstname="Francisco",
            lastname="Virbes",
            user_type=UserType.ORGANIZER,
        ),
    ]


class UserSeeder(Seeder):
    def __init__(self, accounts: list[SeedAccount] | None = None) -> None:
        self._accounts = accounts

    def run(self, db: Session) -> None:
        accounts = self._accounts if self._accounts is not None else development_accounts()
        for account in accounts:
            self._ensure(db, account)

    def _ensure(self, db: Session, account: SeedAccount) -> None:
        email = account.email.strip().lower()
        existing = find_by_email(db, email)
        if existing is not None:
            print(f"[seed] UserSeeder: {email} ya existía")
            return
        if find_by_username(db, account.username) is not None:
            raise SeedError(f"el usuario {account.username} ya existe con otro correo")
        make_user(
            db,
            email=email,
            password=account.password,
            username=account.username,
            firstname=account.firstname,
            lastname=account.lastname,
            gender=account.gender,
            user_type=account.user_type,
            verified=True,
        )
        print(f"[seed] UserSeeder: {email} creado ({account.user_type})")


class UserFactorySeeder(Seeder):
    """Llena participantes y organizadores. No toca las cuentas fijas de UserSeeder."""

    def __init__(
        self,
        participants: int = FACTORY_PARTICIPANTS,
        organizers: int = FACTORY_ORGANIZERS,
    ) -> None:
        self._participants = participants
        self._organizers = organizers

    def run(self, db: Session) -> None:
        self._fill(db, "participante", self._participants, UserType.PARTICIPANT)
        self._fill(db, "organizador", self._organizers, UserType.ORGANIZER)

    def _fill(self, db: Session, prefix: str, count: int, user_type: UserType) -> None:
        # factory_boy está en el grupo dev. Importarlo aquí deja correr el resto sin esa librería.
        try:
            from app.modules.auth.user_factory import create_user
        except ModuleNotFoundError as exc:
            raise SeedError(
                "la factory necesita el grupo dev. Reconstruye la imagen de desarrollo del backend."
            ) from exc

        for number in range(1, count + 1):
            email = f"{prefix}-{number:02d}@example.com"
            username = f"{prefix}-{number:02d}"
            if find_by_email(db, email) is not None:
                print(f"[seed] UserFactorySeeder: {email} ya existía")
                continue
            if find_by_username(db, username) is not None:
                raise SeedError(f"el usuario {username} ya existe con otro correo")
            create_user(
                db,
                email=email,
                username=username,
                password=SEED_PASSWORD,
                user_type=user_type,
                verified=True,
            )
            print(f"[seed] UserFactorySeeder: {email} creado ({user_type})")
