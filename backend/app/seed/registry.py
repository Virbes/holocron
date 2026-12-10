"""Orden de la siembra. Un módulo nuevo agrega su clase aquí, después de las que necesita."""

from app.modules.auth.seed import UserFactorySeeder, UserSeeder
from app.seed.seeder import Seeder

SEEDERS: list[type[Seeder]] = [UserSeeder, UserFactorySeeder]
