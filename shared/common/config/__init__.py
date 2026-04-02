"""Config - Unified configuration management."""

from pathlib import Path
from typing import Any

import tomllib


def load_config(path: str | Path) -> dict[str, Any]:
    """Load a TOML config file."""
    with open(path, "rb") as f:
        return tomllib.load(f)
