"""Contrato de un seeder. Cada módulo implementa el suyo."""

from sqlalchemy.orm import Session


class SeedError(Exception):
    """La siembra no puede continuar. El comando lo traduce a un mensaje y sale."""


class Seeder:
    def run(self, db: Session) -> None:
        raise NotImplementedError
