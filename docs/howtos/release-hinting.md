# Generating a release hint

## What is a "release hint?"

A release hint provides guidance on if and what type of software release is warranted. The guidance is based on user-defined rules applied to every [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext) in the unreleased [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext). Each rule may use how the commit is grouped in the release, the files modified, or both.

You can use this release hint as input to your release tooling. 

## Methods of generating the hint

Adding the `--output` option to the command allows you to specify `release-hint` or `all`. `release-hint` will return the release hint after updating the change log. `all` will return a JSON object with a `release_hint` key after updating the change log.

If you only want the hint, add the `--skip-output-pipeline` option to `--output release-hint`.

```console
$ generate-changelog --output release-hint --skip-output-pipeline
patch
```

## Release rules

There are five parts to a [release rule](/reference/api/release_hint/#generate-changelog-release-hint-releaserule): `match_result`, `no_match_result`, `grouping`, `path`, and `branch`. Only `match_result` is required, but without a `grouping`, `path`, or `branch` value, the rule is ignored. `no_match_result` defaults to `no-release`.

### Match result

This is the hint returned if the `grouping`, `path` and `branch` evaluations return `True`. This is required.

### No match result

This is the hint returned if any of the `grouping`, `path`, or `branch` evaluations return `False`. By default, this is `no-release`.

### Grouping

The [`CommitContext.grouping`](/reference/api/context/#generate-changelog-context-commitcontext-grouping) attribute is always a `tuple` with one or more string values.

The value of `ReleaseRule.grouping` will match the [`CommitContext.grouping`](/reference/api/context/#generate-changelog-context-commitcontext-grouping) differently depending on its value:

:string value: 
  The value is in the [`CommitContext.grouping`](/reference/api/context/#generate-changelog-context-commitcontext-grouping). For example: `"New"` would match both `("Features", "New", )` and `("New", )`.

:sequence of string values:
  The value must match the [`CommitContext.grouping`](/reference/api/context/#generate-changelog-context-commitcontext-grouping) exactly. For example `("New", )` would match `("New", )` but not `("Features", "New", )` or `("New", "Features", )`

:sequence of string values ending with a "*":
  The value must match the beginning of the [`CommitContext.grouping`](/reference/api/context/#generate-changelog-context-commitcontext-grouping). For example `("New", "*", )` would match `("New", )` and `("New", "Features", )` but not `("Features", "New", )`. 

**None:**

It will return a match and rely on the `ReleaseRule.path` to match or not. This is saying "I don't care about the grouping I only care about the path."

### Path

The [`CommitContext.files`](/reference/api/context/#generate-changelog-context-commitcontext-files) attribute is a `set` of paths relative to the repository root. The `ReleaseRule.path` uses [globbing patterns](https://www.malikbrowne.com/blog/a-beginners-guide-glob-patterns) to match against [`CommitContext.files`](/reference/api/context/#generate-changelog-context-commitcontext-files).

### Branch

The `ReleaseRule.branch` is a regular expression matched against the current branch. You can limit some release types to your primary branch, and others to non-primary branches.

## Examples

This will provide a `patch` hint if the grouping contains "Other", but only when a modified file is within the `src` directory and the current branch is either `master` or `main`. Otherwise, it will provide a "no-release" hint.

```yaml
- match_result: patch
  no_match_result: no-release
  grouping: Other
  path: src/*
  branch: master|main
```
This will provide a `dev` hint if the current branch is not `master` or `main`. For this to work all other rules must also specify a `branch` attribute. For example, `branch: master|main`.

```yaml
- match_result: dev
  no_match_result: no-release
  branch: ^((?!master|main).)*$
```
This will prevent any type of release if the current branch is not `master` or `main`. For this to work all other rules must also specify a `branch` attribute. For example, `branch: master|main`.

```yaml
- match_result: no-release
  no_match_result: no-release
  branch: ^((?!master|main).)*$
```
