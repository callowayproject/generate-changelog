"""Shell commands for processing."""

import os
import subprocess
import tempfile
from typing import Callable, Optional

from generate_changelog.actions import register_builtin


@register_builtin
def bash(script: str, environment: Optional[dict] = None) -> str:
    """Runs command-line programs using the bash's shell."""
    handle, script_path = tempfile.mkstemp(suffix=".sh")
    try:
        with os.fdopen(handle, "w") as f:
            f.write(script)

        command = ["bash", "--noprofile", "--norc", "-eo", "pipefail", script_path]

        result = subprocess.run(  # ruff: ignore[subprocess-without-shell-equals-true]
            command,
            env=environment,
            encoding="utf-8",
            capture_output=True,
            check=True,
        )
    finally:
        if script_path:
            os.remove(script_path)

    return result.stdout if result else ""


def _configured_bash(script: Optional[str] = None, environment: Optional[dict] = None) -> Callable:
    """Build the ``bash`` action from ``args``/``kwargs``. Without a ``script``, the input is the script."""
    return lambda input_text: bash(input_text if script is None else script, environment)


# Pipelines call ``configure`` instead of the function itself when an action has ``args`` or ``kwargs``.
bash.configure = _configured_bash  # type: ignore[attr-defined]
