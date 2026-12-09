from collections import defaultdict
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

Listener = Callable[["DomainEvent"], None]


@dataclass(frozen=True)
class DomainEvent:
    """Hecho ya ocurrido. Lleva identificadores y lo mínimo para reaccionar."""

    name: str
    payload: dict[str, Any]


_listeners: dict[str, list[Listener]] = defaultdict(list)


def subscribe(name: str, listener: Listener) -> None:
    _listeners[name].append(listener)


def publish(event: DomainEvent) -> None:
    for listener in list(_listeners[event.name]):
        listener(event)


def clear() -> None:
    """Solo para tests. El proceso real no vacía el bus."""
    _listeners.clear()
