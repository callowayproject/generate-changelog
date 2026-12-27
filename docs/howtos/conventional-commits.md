# Conventional Commits

## Configuration

Add the [`ParseConventionalCommit`](/reference/api/actions/metadata/#generate-changelog-actions-metadata-parseconventionalcommit) action to the `summary_pipeline` configuration.

```yaml {9-12}
<!--@include: ../../tests/fixtures/conventional-commit.yaml{1,20}-->
```

Add the [`ParseBreakingChangeFooter`](/reference/api/actions/metadata/#generate-changelog-actions-metadata-parsebreakingchangefooter) action to the `body_pipeline` configuration.

```yaml {2-5}
<!--@include: ../../tests/fixtures/conventional-commit.yaml{21,29}-->
```

Update the `group_by` configuration. This example orders it by the category (set by the [`commit_classifiers`](/reference/api/configuration/#generate-changelog-configuration-configuration-commit-classifiers) and then by the first scope, if it exists.

```yaml {2-3}
<!--@include: ../../tests/fixtures/conventional-commit.yaml{30,32}-->
```

Set the [`commit_classifiers`](configuration.md#configuration-commit-classifiers) configuration.

```yaml {2-21}
<!--@include: ../../tests/fixtures/conventional-commit.yaml{33,53}-->
```

The commit is classsified by the first rule that matches. So the rules in this example are:

1. "Breaking Changes" if the commit's metadata includes `has_breaking_change` and it is `True`
2. "New Features" if the commit's metadata includes `commit_type` and it is `feat`
3. "Updates" if the commit's metadata includes `commit_type` and it is `fix`, `refactor`, or `update`
4. "Other" if there are no other matches

To filter out some commit types, use `ignore_patterns`:

```yaml
ignore_patterns:
  - (?i)^(?:build|chore|ci|docs|style|perf|test):
```
