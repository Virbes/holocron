"""datos de perfil en users

Revision ID: 0005_user_profile
Revises: 0004_user_photo
Create Date: 2026-12-09

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "0005_user_profile"
down_revision: Union[str, Sequence[str], None] = "0004_user_photo"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("users", sa.Column("phone", sa.String(length=32), nullable=True))
    op.add_column("users", sa.Column("address", sa.String(length=255), nullable=True))
    op.add_column("users", sa.Column("city", sa.String(length=255), nullable=True))
    op.add_column("users", sa.Column("state", sa.String(length=255), nullable=True))
    op.add_column("users", sa.Column("zip", sa.String(length=32), nullable=True))
    op.add_column("users", sa.Column("country", sa.String(length=255), nullable=True))


def downgrade() -> None:
    op.drop_column("users", "country")
    op.drop_column("users", "zip")
    op.drop_column("users", "state")
    op.drop_column("users", "city")
    op.drop_column("users", "address")
    op.drop_column("users", "phone")
