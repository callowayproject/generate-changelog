# Text Processing Actions

An action that takes arguments must be given at least one in `args` or `kwargs`.

## Regular expression flags

`FirstRegExMatch`, `FirstRegExMatchPosition` and `RegexSub` accept these boolean arguments, all `false` by default. Each turns on the matching flag of Python's [`re`](https://docs.python.org/3/library/re.html#flags) module.

| Argument          | Effect                                                                  |
| ----------------- | ----------------------------------------------------------------------- |
| `ascii_flag`      | `\w`, `\d`, `\s` and `\b` match ASCII characters only.                  |
| `ignorecase_flag` | Matching ignores case.                                                  |
| `locale_flag`     | Locale-dependent matching. Python rejects it for text, so leave it off. |
| `multiline_flag`  | `^` and `$` also match at the start and end of each line.               |
| `dotall_flag`     | `.` also matches a newline.                                             |
| `verbose_flag`    | Whitespace and `#` comments in the pattern are ignored.                 |

## AppendString

Add a string to the end of the input.

### Arguments

- `postfix`: The string to append. Defaults to an empty string.

### Example

```yaml
- action: AppendString
  kwargs:
    postfix: " (see the issue tracker)"
```

## FirstRegExMatch

Return the first match of a regular expression in the input.

### Arguments

- `pattern`: **Required.** The regular expression to search for.
- `named_subgroup`: Return this named group of the pattern instead of the whole match.
- `default_value`: The value to return when nothing matches. Defaults to an empty string.
- The [regular expression flags](#regular-expression-flags).

### Example

```yaml
- action: FirstRegExMatch
  kwargs:
    pattern: (?im)^## (?P<rev>\d+\.\d+(?:\.\d+)?)
    named_subgroup: rev
```

## FirstRegExMatchPosition

Return the position where a regular expression first matches the input. It returns `0` both for a match at the start and when nothing matches, and a pipeline passes `0` on as an empty string.

### Arguments

- `pattern`: **Required.** The regular expression to search for.
- The [regular expression flags](#regular-expression-flags).

### Example

```yaml
- action: FirstRegExMatchPosition
  kwargs:
    pattern: "^## "
    multiline_flag: true
```

## PrefixLines

Add a prefix to every line of the input. Trailing spaces are removed from each line, and the result ends with a newline.

### Arguments

- `prefix`: **Required.** The string to put in front of each line.
- `first_line`: A different prefix for the first line. Defaults to `prefix`.

### Example

This turns the input into a list item with indented continuation lines:

```yaml
- action: PrefixLines
  kwargs:
    prefix: "  "
    first_line: "- "
```

## PrefixString

Add a string to the start of the input.

### Arguments

- `prefix`: The string to prefix. Defaults to an empty string.

### Example

```yaml
- action: PrefixString
  kwargs:
    prefix: "* "
```

## RegexSub

Replace every match of a regular expression in the input.

### Arguments

- `pattern`: **Required.** The regular expression to replace.
- `replacement`: The replacement string. It can refer to groups of the pattern, like `\1`. Defaults to an empty string.
- The [regular expression flags](#regular-expression-flags).

### Example

```yaml
- action: RegexSub
  kwargs:
    pattern: '#(\d+)'
    replacement: '[#\1](https://github.com/owner/repo/issues/\1)'
```

## SetDefault

Return a default value when the input is empty.

### Arguments

- `default`: The value to return for empty input. Defaults to an empty string.

### Example

```yaml
- action: SetDefault
  args:
    - no commit message
```

## Slice

Return part of the input, like Python's `text[start:stop:step]`.

### Arguments

- `start`: The index to start at. Defaults to the beginning.
- `stop`: The index to stop before. Defaults to the end.
- `step`: Take every `step`th character. Defaults to every character.

### Example

This keeps the first 72 characters:

```yaml
- action: Slice
  kwargs:
    stop: 72
```

## Strip

Remove characters from both ends of the input.

### Arguments

- `chars`: The set of characters to remove. Defaults to a space.

### Example

```yaml
- action: Strip
  kwargs:
    chars: .
```

## WrapParagraphs

Split the input into paragraphs, wrap each one to a maximum width, and join them again.

### Arguments

- `paragraph_pattern`: A regular expression matching the break between paragraphs. Defaults to a blank line.
- `paragraph_join`: The string to put between the wrapped paragraphs. Defaults to a blank line.
- `width`: The maximum line width. Defaults to `88`.

### Example

```yaml
- action: WrapParagraphs
  kwargs:
    width: 72
```

## capitalize

Capitalize the first character of the input, leaving the rest unchanged. It takes no arguments.

```yaml
- action: capitalize
```

## prefix_caret

Add `^` to the start of the input. It takes no arguments.

```yaml
- action: prefix_caret
```

## append_dot

Add a period to the end of the input. It takes no arguments.

```yaml
- action: append_dot
```

## noop

Return the input unchanged. It takes no arguments.

```yaml
- action: noop
```

## strip_spaces

Remove spaces from both ends of the input. It takes no arguments.

```yaml
- action: strip_spaces
```
