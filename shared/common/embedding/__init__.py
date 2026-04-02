"""Embedding - Embedding service client abstraction."""

from abc import ABC, abstractmethod


class EmbeddingClient(ABC):
    """Abstract embedding provider."""

    @abstractmethod
    async def embed(self, text: str) -> list[float]:
        ...

    @abstractmethod
    async def embed_batch(self, texts: list[str]) -> list[list[float]]:
        ...
