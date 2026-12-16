# Class 0.1: Git as a team tool

**Estimated time:** 2 to 3 hours

## Goal

By the end of this class you will understand how Git works *inside*, not just which commands to type. You will use a branch + pull request workflow for every class in this course, so this class sets the habits for everything that follows.

## Why this matters

You already use Git. In a team, the difference between a junior and a senior is rarely the commands. It is:

- **History as communication.** Your commits are read months later, by people who were not there, during an incident. Clear history saves hours.
- **Safe change.** Small, reversible changes are easier to review, to test, and to undo.
- **Recovery.** Knowing how to undo a mistake (including a leaked secret) calmly is a core professional skill.

## 1. What Git really stores

- A **commit** is a snapshot of your whole project plus a pointer to its parent commit(s). It is not a diff.
- Commits form a graph (a DAG: directed acyclic graph). Each commit knows its parents; parents do not know their children.
- A **branch** is only a movable label that points to one commit. Creating a branch is nearly free.
- `HEAD` is a pointer to "where you are now" (usually the current branch).
- A **remote** (like `origin`) is another copy of the repository. `main` and `origin/main` are different labels: your local one and your last known copy of the remote one.

Mental model: draw the graph. When you are confused, draw circles for commits and arrows to parents, and mark where each branch label and `HEAD` point.

## 2. The three areas

Files move through three places: **working directory** (your files), **staging area / index** (what the next commit will contain), and **repository** (committed history). `git add` moves changes to the staging area; `git commit` records the staged snapshot.

This is why you can commit only *part* of your work, and why `git status` shows two lists.

## 3. Fetch, pull and push

- `git fetch` downloads new commits from the remote without changing your branch.
- `git pull` is `fetch` followed by a merge (or a rebase, if configured).
- `git push` uploads your commits and moves the remote branch label.

A good habit: `fetch` first, look at what changed, then decide how to integrate it.

## 4. Merge vs rebase

Both integrate the work of one branch into another.

- **Merge** creates a new commit with two parents. History keeps the real shape (parallel work is visible). Safe, nothing is rewritten.
- **Rebase** replays your commits on top of another commit, creating *new* commits. History becomes linear and easier to read, but you rewrite history.

Rule of thumb used by most teams: **never rewrite history that other people already have** (commits you have pushed to a shared branch). Rebase your own local or personal feature branches; do not rebase `main`.

Conflicts happen when the same lines changed in both branches. Git cannot choose, so it marks the file and asks you. A conflict is not an error: it is Git asking a human to decide.

## 5. Writing good commits

Follow the **Conventional Commits** format:

```
<type>(<optional scope>): <short summary in the imperative>

<optional body: explain WHY, not what>
```

Common types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`. Examples:

- `feat(api): add endpoint to create test suites`
- `fix(runner): retry on rate limit errors`
- `docs: explain how to run the project`

Good commits are **small** (one idea each), **complete** (the project still works), and **explained** (the summary says what, the body says why).

## 6. Undoing things

Which command to use depends on *where the change is*:

| Situation | Tool |
|---|---|
| Discard uncommitted changes in a file | `git restore <file>` |
| Unstage a file | `git restore --staged <file>` |
| Fix the last commit (not pushed) | `git commit --amend` |
| Undo a pushed commit safely | `git revert <commit>` (creates a new commit) |
| Move a branch label backwards (local only) | `git reset` (understand `--soft`, `--mixed`, `--hard` first) |
| "I lost something" | `git reflog` (shows where `HEAD` has been) |

**Secrets:** if you push a secret (API key, password), removing it in a later commit is **not enough**: it stays in history and may already have been copied. You must **revoke the secret** and create a new one first, and only then clean up history if needed.

## 7. Pull requests

A pull request (PR) is a proposal to merge a branch, plus a space for discussion. A good PR:

- Is small enough to review in 10 to 15 minutes.
- Has a title that says what changes and a description that says **why**, how it was tested, and what to look at carefully.
- Passes automated checks before a human reads it (we will add CI later).

## Reading list

1. Pro Git book (free, git-scm.com/book):
   - Chapter 1.3 "What is Git?" (snapshots, the three states)
   - Chapter 3.1 "Branches in a Nutshell"
   - Chapter 3.2 "Basic Branching and Merging"
   - Chapter 3.6 "Rebasing"
   - Chapter 2.4 "Undoing Things"
2. Conventional Commits specification (conventionalcommits.org), the short summary section.
3. GitHub Docs: "About pull requests".

## Key vocabulary

commit, DAG, branch, HEAD, remote, origin, staging area, fetch, merge, rebase, fast-forward, conflict, amend, revert, reflog, pull request.

## Next

Open `EXERCISES.md`.
