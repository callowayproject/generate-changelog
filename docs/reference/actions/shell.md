# Shell Actions

## bash

Run a `bash` script and return what it writes to standard output. The script runs with `-eo pipefail`, so a failing command stops the run with an error.

### Arguments

Both are optional.

- `script`: The script to run. Without it, the pipeline's input is the script. With it, the input is ignored.
- `environment`: A mapping of environment variables that replaces the current environment.

Like other string arguments, `script` is rendered as a [Jinja](https://jinja.palletsprojects.com/) template first, so bash syntax such as `${#name}` needs to be wrapped in `{% raw %}`. Values inside `environment` are not rendered.

### Examples

```yaml
starting_tag_pipeline:
  - action: bash
    kwargs:
      script: printf %s "$(git describe --tags --abbrev=0)"
```

The output is returned as is, including any trailing newline. Here the result must be exactly a tag name, so the script writes it without one.

To keep the script in a file, read it with an earlier action:

```yaml
starting_tag_pipeline:
  - action: ReadFile
    kwargs:
      filename: latest-tag.sh
  - action: bash
```

`latest-tag.sh` could contain:

```bash
printf %s "$(git describe --tags --abbrev=0)"
```
