from app.core.events import DomainEvent, clear, publish, subscribe


def test_publish_reaches_subscribers() -> None:
    clear()
    seen: list[str] = []
    subscribe("UserRegistered", lambda event: seen.append(event.name))
    publish(DomainEvent(name="UserRegistered", payload={"user_id": 1}))
    assert seen == ["UserRegistered"]
    clear()
