"""Pipeline - Data pipeline orchestration utilities."""

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any


@dataclass
class PipelineStep:
    """A single step in a data pipeline."""

    name: str
    description: str


class BasePipeline(ABC):
    """Base class for data production pipelines."""

    def __init__(self, name: str) -> None:
        self.name = name
        self.steps: list[PipelineStep] = []

    @abstractmethod
    async def run(self, input_data: Any) -> Any:
        """Execute the full pipeline."""
        ...
