"""Basic shell commands."""

import pytest

from generate_changelog.actions import shell
from generate_changelog.pipeline import pipeline_factory


def test_shell():
    """Running shell scripts."""
    env = {
        "FOO": "bar",
    }
    sh_script = shell.bash("echo ${FOO}", environment=env)
    assert sh_script == "bar\n"


@pytest.mark.parametrize(
    ["config", "input_value", "expected"],
    [
        pytest.param({}, "echo hi", "hi\n", id="input-is-script"),
        pytest.param({"kwargs": {"script": "echo hi"}}, "", "hi\n", id="script-kwarg"),
        pytest.param({"args": ["echo hi"]}, "", "hi\n", id="script-arg"),
        pytest.param({"kwargs": {"environment": {"FOO": "bar"}}}, "echo $FOO", "bar\n", id="environment-kwarg"),
        pytest.param(
            {"kwargs": {"script": "echo $FOO", "environment": {"FOO": "bar"}}}, "exit 1", "bar\n", id="both-kwargs"
        ),
    ],
)
def test_bash_action(config: dict, input_value: str, expected: str):
    """The bash action runs from a pipeline with or without arguments."""
    assert pipeline_factory([{"action": "bash", **config}]).run(input_value) == expected
