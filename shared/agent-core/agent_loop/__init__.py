"""Agent Loop - Core reasoning loop: query → think → tool_call → observe."""

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any


@dataclass
class AgentState:
    """Runtime state for an agent session."""

    messages: list[dict[str, Any]] = field(default_factory=list)
    tool_results: list[dict[str, Any]] = field(default_factory=list)
    metadata: dict[str, Any] = field(default_factory=dict)


class BaseAgent(ABC):
    """Base class for all agents."""

    def __init__(self, name: str, tools: list["BaseTool"] | None = None):
        self.name = name
        self.tools = tools or []
        self.state = AgentState()

    @abstractmethod
    async def run(self, query: str) -> str:
        """Execute the agent loop for a given query."""
        ...

    @abstractmethod
    async def step(self, state: AgentState) -> AgentState:
        """Execute a single reasoning step."""
        ...
