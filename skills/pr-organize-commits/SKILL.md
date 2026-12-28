---
name: pr-organize-commits
description: Split messy WIP commits into clean, logical commits that tell a clear story of the changes, in the user's own commit style and following Kent Beck's "Tidy First?" principles.
disable-model-invocation: true
---

Split messy WIP commits into clean, logical commits that tell a clear story of the changes made. The goal is to organize commits, not change functionality: the tree at the end is identical to the tree at the start.

Work locally and never push to a remote. Don't explain your reasoning; just execute the task.

## Tidy First?

Kent Beck's principles drive every split:

- Tidy first, then add features
- Make tidying changes in separate commits
- Keep commits small and focused
- Group related tidying operations together
- Separate behavior-changing commits from structure-changing commits

## Process

### 1. Analyze the current state

Examine the WIP changes with `git diff` and `git status`. Record the SHA of the current WIP commit (`git rev-parse HEAD`): it is the reference for the final validation.

Only work with staged and committed changes. Don't touch untracked files or unstaged changes, and don't alter the behavior of the code.

### 2. Study the user's commit patterns

```sh
name=$(git config get user.name); email=$(git config get user.email)
git --no-pager log -n 500 --author="$name" --no-merges --pretty=format:%s
```

Match the user's historical style. Don't bring in external standards or guidelines. Ignore auto-generated commits.

### 3. Create a working branch

Record the current branch name (`git branch --show-current`): it is the starting branch you reset in step 8. Then switch to a new branch with the `co-` prefix. Reuse the current branch name if set, otherwise create a concise yet descriptive name from the WIP changes (`co-refactor-auth-module`).

### 4. Classify the changes

- Tidying (formatting, renaming, dead code removal, etc.)
- Infrastructure / setup
- Feature implementation
- Bug fixes
- Documentation

### 5. Plan and execute the split

- **Short story**: aim at 5 commits maximum.
- **Small chapters**: aim at 5 changes maximum per commit. Mechanical changes (lint, generated files) count as one.
- **Sequential story**: tidying first, then docs (e.g. README) and tests before implementation and behavior changes. Never use something before the commit that creates it.
- **Split by concern**: when one file's changes address different concerns, split them across commits with `git add -p`.
- **Dependencies together**: group dependency manifest and lockfile changes in one commit, never as a feature or fix.
- **Comment-only changes** are `chore`, never feat, fix or refactor.

Keep each commit atomic and focused on a single concern. Together the commits should read as a natural progression of the work.

### 6. Write the commit messages

- Follow the user's historical commit message style.
- Never add `Co-Authored-By` or `Assisted-By` trailers.
- Never mention code comments.
- Keep to a single line unless more is absolutely necessary for clarity.

### 7. Validate the final state

Once all commits are split, diff the working tree against the WIP SHA recorded in step 1:

```sh
git diff <wip-sha>
```

The diff MUST be empty: that guarantees no code was added, removed, or altered during the reorganization. If it is not empty, STOP and report the discrepancy; the task is not complete.

### 8. Reset the starting branch

Point the starting branch recorded in step 3 at the `co-` branch, switch back to it, and delete the `co-` branch:

```sh
git branch -f <start> HEAD
git switch <start>
git branch -d co-<name>
```

The trees are identical, so the switch keeps untracked files and unstaged changes as they are. Report the WIP SHA from step 1 so the user can restore the original history with `git reset --keep <wip-sha>`.
