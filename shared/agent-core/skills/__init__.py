"""Skills - Reusable prompt template + tool combinations."""

from dataclasses import dataclass, field
from typing import Any


@dataclass
class Skill:
    """A named, reusable operation combining prompt templates and tool sequences."""

    name: str
    description: str
    prompt_template: str
    required_tools: list[str] = field(default_factory=list)

    def render_prompt(self, **kwargs: Any) -> str:
        return self.prompt_template.format(**kwargs)


class SkillRegistry:
    """Central registry for skill discovery."""

    def __init__(self) -> None:
        self._skills: dict[str, Skill] = {}

    def register(self, skill: Skill) -> None:
        self._skills[skill.name] = skill

    def get(self, name: str) -> Skill | None:
        return self._skills.get(name)

    def list_skills(self) -> list[Skill]:
        return list(self._skills.values())
