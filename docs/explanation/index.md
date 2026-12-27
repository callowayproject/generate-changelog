# How *Generate Changelog* Works

Generate Changelog requires a git tag to indicate each version, or release, in the git repository.

The two foundational functions are getting the starting tag and processing the commits from that starting point. Based on the results of these functions, we can suggest a release hint and render a change log and release notes.

## Get the starting tag

This step determines the processing starting point using the `--starting-tag` command line option or the `starting_tag_pipeline` configuration. If no starting tag is found, it starts at the first commit.

## Process commits

This step filters and processes each commit from a starting point and converts it to a [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext).

For each commit since the starting point:

1. Discard the commit if it matches the [`ignore_patterns`](/reference/api/configuration/#generate-changelog-configuration-configuration-ignore-patterns) configuration.
2. Run the `summary` line through the [`summary_pipeline`](/reference/api/configuration/#generate-changelog-configuration-configuration-summary-pipeline) configuration.
3. Run the `body` through the [`body_pipeline`](/reference/api/configuration/#generate-changelog-configuration-configuration-body-pipeline) configuration.
4. Assign the commit a `category` based on the first matching item in the [`commit_classifiers`](/reference/api/configuration/#generate-changelog-configuration-configuration-commit-classifiers) configuration.
5. Assign the commit a `grouping` based on the [`group_by`](/reference/api/configuration/#generate-changelog-configuration-configuration-group-by) configuration.
6. Create a [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext) from the commit's processed attributes.

## Process tags

This step gathers and filters all tags from a starting point and converts them to a [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext).

For each tag since the starting point:

1. Discard the tag if it does not match the [`tag_pattern`](/reference/api/configuration/#generate-changelog-configuration-configuration-tag-pattern) configuration.
2. Convert the tag to a [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext).
3. Assign each [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext) to a [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext) according to its tag if the underlying commit is tagged or the next valid tag in the timeline. 
4. Assign [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext)s since the last tag assigned a [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext) named [`unreleased_label`](/reference/api/configuration/#generate-changelog-configuration-configuration-unreleased-label).

5. Each [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext) sorts its assigned [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext)s by its `grouping` attribute.

## Optional: suggest a release type

This is a map-reduce function where each rule in the [`release_hint_rules`](/reference/api/configuration/#generate-changelog-configuration-configuration-release-hint-rules) configuration is applied to each [`CommitContext`](/reference/api/context/#generate-changelog-context-commitcontext) in the unreleased [`VersionContext`](/reference/api/context/#generate-changelog-context-versioncontext) and returns a [`release_type`](/reference/api/configuration/#generate-changelog-configuration-release-type-order). The resulting values are reduced to the maximum value according to this listing:

1. no-release
2. alpha
3. beta
4. dev
5. pre-release
6. release-candidate
7. patch
8. minor
9. major


## Render the changelog

This involves rendering a complete or partial changelog using [Jinja templates](https://jinja.palletsprojects.com). For incremental change logs (those with a starting tag), only the `heading.md.jinja` and `versions.md.jinja` templates are rendered and returned. For full change logs, the `base.md.jinja` template is rendered and returned.
