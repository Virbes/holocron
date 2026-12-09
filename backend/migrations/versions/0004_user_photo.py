"""columna users.photo

Revision ID: 0004_user_photo
Revises: 0003_auth_tokens
Create Date: 2026-12-09

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "0004_user_photo"
down_revision: Union[str, Sequence[str], None] = "0003_auth_tokens"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("users", sa.Column("photo", sa.String(length=255), nullable=True))


def downgrade() -> None:
    op.drop_column("users", "photo")
