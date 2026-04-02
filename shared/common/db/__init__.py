"""DB - Database and storage adapters."""

from abc import ABC, abstractmethod
from typing import Any


class BaseRepository(ABC):
    """Abstract base for data access."""

    @abstractmethod
    async def get(self, id: str) -> Any | None:
        ...

    @abstractmethod
    async def save(self, id: str, data: Any) -> None:
        ...

    @abstractmethod
    async def delete(self, id: str) -> None:
        ...

    @abstractmethod
    async def query(self, filters: dict[str, Any]) -> list[Any]:
        ...
