# Shell Actions

## bash

Run the input as a `bash` script and return what it writes to standard output. The script runs with `-eo pipefail`, so a failing command stops the run with an error.

### Arguments

Use `bash` without `args` or `kwargs`: the pipeline's input is the script.

- `script`: The script to run. It is filled from the pipeline's input.
- `environment`: A mapping of environment variables that replaces the current environment. It cannot be set in a pipeline, only when calling the function from Python.

### Example

The `starting_tag_pipeline` starts with an empty input, so an earlier action has to produce the script. This reads it from a file:

```yaml
starting_tag_pipeline:
  - action: ReadFile
    kwargs:
      filename: latest-tag.sh
  - action: bash
```

The output is returned as is, including any trailing newline. Here the result must be exactly a tag name, so write it without one. `latest-tag.sh` could contain:

```bash
printf %s "$(git describe --tags --abbrev=0)"
```
