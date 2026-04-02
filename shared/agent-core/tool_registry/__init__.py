"""Tool Registry - Unified tool interface, registration, and dispatch."""

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any


@dataclass
class ToolSchema:
    """JSON-schema-like definition for a tool's parameters."""

    name: str
    description: str
    parameters: dict[str, Any]


class BaseTool(ABC):
    """Base class for all tools. Domain-specific tools extend this."""

    @property
    @abstractmethod
    def schema(self) -> ToolSchema:
        """Return the tool's schema for LLM function calling."""
        ...

    @abstractmethod
    async def execute(self, **kwargs: Any) -> Any:
        """Execute the tool with the given parameters."""
        ...


class ToolRegistry:
    """Central registry for tool discovery and dispatch."""

    def __init__(self) -> None:
        self._tools: dict[str, BaseTool] = {}

    def register(self, tool: BaseTool) -> None:
        self._tools[tool.schema.name] = tool

    def get(self, name: str) -> BaseTool | None:
        return self._tools.get(name)

    def list_schemas(self) -> list[ToolSchema]:
        return [t.schema for t in self._tools.values()]

    async def dispatch(self, name: str, **kwargs: Any) -> Any:
        tool = self._tools.get(name)
        if not tool:
            raise ValueError(f"Tool not found: {name}")
        return await tool.execute(**kwargs)
