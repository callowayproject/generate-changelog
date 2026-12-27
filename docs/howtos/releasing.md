# Releasing

This guide releases your project using `generate-changelog` to suggest what kind of release to make and to write the changelog, and [bump-my-version](https://github.com/callowayproject/bump-my-version) to change the version number.

## Set up

Configure bump-my-version to stamp the new version into your changelog, as described in [Incremental changelog with bump-my-version](recipes.md#incremental-changelog-with-bump-my-version).

## Decide the version

Using [semantic versioning](https://semver.org/):

> Given a version number MAJOR.MINOR.PATCH, increment the:
>
> 1. MAJOR version when you make incompatible API changes,
> 2. MINOR version when you add functionality in a backwards-compatible manner, and
> 3. PATCH version when you make backwards-compatible bug fixes.

`generate-changelog` can suggest one from your unreleased commits, using your [release rules](release-hinting.md):

```console
$ generate-changelog --skip-output-pipeline --output release-hint
patch
```

The hint is a suggestion. If it is `no-release`, your rules found nothing worth releasing. With the default rules, branches other than `main` and `master` get `dev`, so release from your main branch.

## Release

1. Add the unreleased changes to `CHANGELOG.md`:

    ```console
    $ generate-changelog
    ```

2. Review `CHANGELOG.md` and edit it if needed.

3. Bump the version, using `patch`, `minor`, or `major`. This replaces "Unreleased" with the new version, commits, and tags. `--allow-dirty` is needed because the changelog is not committed yet.

    ```console
    $ bump-my-version bump --allow-dirty patch
    ```

4. Push the commit and the tag:

    ```console
    $ git push
    $ git push --tags
    ```
