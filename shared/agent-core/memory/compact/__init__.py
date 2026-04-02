"""Compact - Conversation compression strategies."""

from abc import ABC, abstractmethod
from typing import Any


class CompactStrategy(ABC):
    """Base class for context compression strategies."""

    @abstractmethod
    async def compact(self, messages: list[dict[str, Any]]) -> list[dict[str, Any]]:
        """Compress a list of messages to reduce token usage."""
        ...
