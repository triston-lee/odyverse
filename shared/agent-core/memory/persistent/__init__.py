"""Persistent Memory - Cross-session knowledge storage and retrieval."""

from abc import ABC, abstractmethod
from typing import Any


class PersistentMemory(ABC):
    """Base class for persistent memory backends."""

    @abstractmethod
    async def save(self, key: str, value: Any) -> None:
        ...

    @abstractmethod
    async def load(self, key: str) -> Any | None:
        ...

    @abstractmethod
    async def search(self, query: str, top_k: int = 5) -> list[Any]:
        ...
