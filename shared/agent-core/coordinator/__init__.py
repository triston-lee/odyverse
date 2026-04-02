"""Coordinator - Multi-agent orchestration (coordinator/worker pattern)."""

from dataclasses import dataclass
from typing import Any

from agent_core.agent_loop import BaseAgent


@dataclass
class TaskAssignment:
    """A task dispatched from coordinator to a worker agent."""

    task_id: str
    description: str
    agent_name: str
    params: dict[str, Any] | None = None


class Coordinator:
    """Dispatches subtasks to worker agents and aggregates results."""

    def __init__(self) -> None:
        self._agents: dict[str, BaseAgent] = {}

    def register_agent(self, agent: BaseAgent) -> None:
        self._agents[agent.name] = agent

    async def dispatch(self, assignments: list[TaskAssignment]) -> list[Any]:
        """Run multiple task assignments (can be parallelized later)."""
        results = []
        for assignment in assignments:
            agent = self._agents.get(assignment.agent_name)
            if not agent:
                raise ValueError(f"Agent not found: {assignment.agent_name}")
            result = await agent.run(assignment.description)
            results.append(result)
        return results
