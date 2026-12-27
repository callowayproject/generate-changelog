# Contributing

## Getting started with development

### Setup

The project uses [uv](https://docs.astral.sh/uv/) to manage its environment.

1. Clone the repository
    ```console
    git clone https://github.com/callowayproject/generate-changelog.git
    ```
2. Enter the repository
    ```console
    cd generate-changelog
    ```
3. Create the virtual environment and install the development requirements
    ```console
    uv sync --all-extras --all-groups
    ```

### Run tests

```console
uv run pytest
```

## Build the documentation

The documentation is a [VitePress](https://vitepress.dev) site in `docs/`, so you also need [Node.js](https://nodejs.org). The CLI and API reference pages are generated from the code by `docs/scripts/generate_reference.py`, which `dev` and `build` run for you.

```console
cd docs
npm ci
npm run dev      # preview while you edit
npm run build    # check that the site builds
```

## Install Pre-commit Hooks

Pre-commit hooks are scripts that run every time you make a commit. If any of the scripts fail, it stops the commit. You can see a listing of the checks in the ``.pre-commit-config.yaml`` file.

```console
uv run pre-commit install
```
