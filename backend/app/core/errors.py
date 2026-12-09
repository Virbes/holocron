class DomainError(Exception):
    """Error de negocio. Un solo manejador lo traduce a HTTP."""

    def __init__(self, status_code: int, detail: str | dict[str, str]) -> None:
        self.status_code = status_code
        self.detail = detail
        super().__init__(detail if isinstance(detail, str) else "error de dominio")
