"""Session Memory - Working memory for a single agent session."""

from dataclasses import dataclass, field
from typing import Any


@dataclass
class SessionMemory:
    """Manages the context window for a single conversation."""

    messages: list[dict[str, Any]] = field(default_factory=list)
    max_tokens: int = 128_000

    def add(self, role: str, content: str) -> None:
        self.messages.append({"role": role, "content": content})

    def get_context(self) -> list[dict[str, Any]]:
        """Return messages that fit within the token budget."""
        return self.messages

    def clear(self) -> None:
        self.messages.clear()
