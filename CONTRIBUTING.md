# Contributing to I&N Kids

Thank you for your interest in contributing to I&N Kids. This guide describes how we work so that every change, whether code, documentation or configuration, is easy to review and safe to merge.

## Table of contents

- [Ground rules](#ground-rules)
- [Branching model](#branching-model)
- [Commit messages](#commit-messages)
- [Issues](#issues)
- [Pull requests](#pull-requests)

## Ground rules

1. **Never commit directly to `main`.** Every change reaches `main` through a pull request, so it is always reviewed.
2. **One branch per feature, fix or task.** Do not mix unrelated changes in the same branch; it keeps reviews focused and avoids conflicts.
3. **Every pull request needs at least one approving review** from someone other than its author. Do not merge your own pull request without a review unless it is absolutely necessary.
4. **Delete working branches after merging.** Remove your local copy with `git branch -d <branch>`.
5. **Never delete `main`**, and **never force-push to it.** Rewriting shared history can cause other contributors to lose work.
6. **Keep your branch up to date.** Pull frequently and bring the latest `main` into your branch before opening a pull request.
7. **Never commit secrets**: `.env` files, the API secret key, EmailJS keys or database credentials. Use environment variables and keep them out of version control.

## Branching model

`main` holds the stable version of the project. Every merge into it comes from an approved pull request with passing type and formatting checks.

### Branch names

Use the format `<type>/<short-description>` in lowercase, separating words with hyphens. When the work is tracked by an issue, include its number, for example `docs/12-update-wireframes`.

| Type        | Use for                                           | Example                         |
| ----------- | ------------------------------------------------- | ------------------------------- |
| `feat/`     | A new feature                                     | `feat/edit-routine-task`        |
| `fix/`      | A bug fix                                         | `fix/duplicate-email-check`     |
| `docs/`     | Documentation-only changes                        | `docs/update-readme`            |
| `refactor/` | Code improvements that do not change behavior     | `refactor/clean-up-validations` |
| `test/`     | Adding or adjusting tests                         | `test/post-routes-tests`        |
| `chore/`    | Maintenance, dependencies and build configuration | `chore/update-dependencies`     |
| `style/`    | Formatting changes that do not affect logic       | `style/standardize-css`         |

## Commit messages

This project follows the [Conventional Commits](https://www.conventionalcommits.org/) specification. Write messages **in English**, in the imperative mood, and explain _why_ the change was made rather than only what changed.

```
<type>[optional scope]: <description>

[optional body]
```

Example: `fix(client): keep the selected weekday when creating a task`

Keep commits atomic: one logical change per commit.

| Type       | Meaning                                              |
| ---------- | ---------------------------------------------------- |
| `feat`     | A new feature                                        |
| `fix`      | A bug fix                                            |
| `docs`     | Documentation changes                                |
| `refactor` | A change that neither fixes a bug nor adds a feature |
| `test`     | Adding or correcting tests                           |
| `chore`    | Maintenance, dependencies and configuration          |
| `style`    | Formatting changes that do not affect logic          |

## Issues

When you open an issue, describe what happens, what you expected, the steps to reproduce it and your environment. For feature requests, explain the problem the feature solves.

## Pull requests

- Describe what changes and how to test it.
- Link the related issue. Use `Closes #NN` when the pull request fully resolves it.
- Describe anything that was removed or moved.
- Before opening the pull request, run `npx prettier --check client server` in the repository root and `npm run typecheck` in `server`, for every project you changed.

If you are unsure about something, open a discussion or ask the maintainers before making changes that depart from these conventions.
