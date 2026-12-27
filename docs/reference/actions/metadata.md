# Metadata Actions

## ParseTrailers

Remove the trailers from a commit message and put them into the commit's metadata.

### Arguments

- `commit_metadata`: **Required.** The function that stores the trailers. Set it to `save_commit_metadata`; see [metadata callbacks](index.md#metadata-callbacks).

### Example

```yaml
body_pipeline:
  - action: ParseTrailers
    kwargs:
      commit_metadata: save_commit_metadata
```

In Git, trailers are key-value pairs written inside commit messages that make things like issue references programmatically accessible. For example, the following commit message:

```
Awesome new feature

Some details about this commit

Closes: #1234
```

The last line is an example of a trailer. It consists of a token (`Closes`), a separator (`:`), and a value (`#1234`).

This action converts the above commit message to:

```
Awesome new feature

Some details about this commit
```

It also sets `metadata.trailers.closes` to `["#1234"]` for use in the template. Tokens are lowercased, and each has a list of values.

More info:

- <https://git.wiki.kernel.org/index.php/CommitMessageConventions>
- <https://lore.kernel.org/git/60ad75ac7ffca_2ae08208b@natae.notmuch/>
