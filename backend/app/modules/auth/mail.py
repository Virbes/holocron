import logging
import smtplib
from dataclasses import dataclass
from email.message import EmailMessage
from email.utils import formataddr
from html import escape

from app.core.config import Settings, get_settings
from app.modules.auth.models import User

logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class Outgoing:
    to: str
    subject: str
    text: str
    html: str


def deliver(message: Outgoing) -> None:
    """Envía por SMTP. Los tests sustituyen esta función y no abren la red."""
    settings = get_settings()
    if not settings.mail_host or not settings.mail_from_address:
        raise RuntimeError("el correo saliente no está configurado")

    email = EmailMessage()
    email["Subject"] = message.subject
    email["From"] = formataddr((settings.mail_from_name, settings.mail_from_address))
    email["To"] = message.to
    email.set_content(message.text)
    email.add_alternative(message.html, subtype="html")

    if _use_ssl(settings):
        with smtplib.SMTP_SSL(settings.mail_host, settings.mail_port, timeout=30) as smtp:
            _login_and_send(smtp, settings, email)
    else:
        with smtplib.SMTP(settings.mail_host, settings.mail_port, timeout=30) as smtp:
            smtp.ehlo()
            smtp.starttls()
            smtp.ehlo()
            _login_and_send(smtp, settings, email)

    logger.info("correo enviado a %s (%s)", message.to, message.subject)


def send_verification(user: User, token: str) -> None:
    deliver(_verification(user, token))


def send_password_reset(user: User, token: str) -> None:
    deliver(_password_reset(user, token))


def _use_ssl(settings: Settings) -> bool:
    return (
        settings.mail_encryption.lower() == "ssl"
        or settings.mail_scheme.lower() == "smtps"
        or settings.mail_port == 465
    )


def _login_and_send(
    smtp: smtplib.SMTP,
    settings: Settings,
    email: EmailMessage,
) -> None:
    if settings.mail_username:
        smtp.login(settings.mail_username, settings.mail_password)
    smtp.send_message(email)


def _link(path: str, token: str) -> str:
    base = get_settings().app_public_url.rstrip("/")
    return f"{base}{path}?token={token}"


def _verification(user: User, token: str) -> Outgoing:
    product = get_settings().mail_from_name or "Holocron"
    link = _link("/verify-email", token)
    name = escape(user.firstname.strip() or user.username)
    hours = get_settings().verify_email_expire_hours
    text = (
        f"Hola {user.firstname.strip() or user.username}.\n\n"
        f"Confirma tu correo para entrar a {product}. "
        "Hasta que lo hagas, el inicio de sesión queda bloqueado.\n\n"
        f"{link}\n\n"
        f"El enlace vence en {hours} horas. Si no creaste esta cuenta, ignora este correo.\n"
    )
    html = (
        f"<p>Hola {name}.</p>"
        f"<p>Confirma tu correo para entrar a {escape(product)}. "
        "Hasta que lo hagas, el inicio de sesión queda bloqueado.</p>"
        f'<p><a href="{escape(link, quote=True)}">Confirmar correo</a></p>'
        f"<p>El enlace vence en {hours} horas. Si no creaste esta cuenta, ignora este correo.</p>"
    )
    return Outgoing(
        to=user.email,
        subject=f"Confirma tu correo en {product}",
        text=text,
        html=html,
    )


def _password_reset(user: User, token: str) -> Outgoing:
    product = get_settings().mail_from_name or "Holocron"
    link = _link("/reset-password", token)
    name = escape(user.firstname.strip() or user.username)
    minutes = get_settings().reset_password_expire_minutes
    text = (
        f"Hola {user.firstname.strip() or user.username}.\n\n"
        f"Recibimos una solicitud para restablecer tu contraseña en {product}.\n\n"
        f"{link}\n\n"
        f"El enlace vence en {minutes} minutos. Si no fuiste tú, ignora este correo.\n"
    )
    html = (
        f"<p>Hola {name}.</p>"
        f"<p>Recibimos una solicitud para restablecer tu contraseña en {escape(product)}.</p>"
        f'<p><a href="{escape(link, quote=True)}">Restablecer contraseña</a></p>'
        f"<p>El enlace vence en {minutes} minutos. Si no fuiste tú, ignora este correo.</p>"
    )
    return Outgoing(
        to=user.email,
        subject=f"Restablece tu contraseña en {product}",
        text=text,
        html=html,
    )
