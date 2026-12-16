# Course: from QA engineer to Product / AI Engineer

This folder is a self-paced course. Every class teaches one concept and applies it to a real part of the **Eval Lab** project (`02-eval-lab/`).

## How a class works

Each class lives in its own folder and contains:

| File | Who writes it | Purpose |
|---|---|---|
| `README.md` | Course (Claude) | The theory: concepts, the "why", reading list |
| `EXERCISES.md` | Course (Claude) | Tasks, hints, and acceptance criteria |
| `ANSWERS.md` | You | Your written answers and notes |
| `FEEDBACK.md` | Course (Claude) | Code review: comments and guiding questions, never full solutions |

## Working method

1. Read `README.md`. Follow the reading list.
2. Create a branch for the class: `git switch -c class/<id>-<short-name>`.
3. Do the exercises. You write the code. Commit small and often (Conventional Commits).
4. Write your notes in `ANSWERS.md`. Explain things in your own words, in English.
5. Ask for a review. Read `FEEDBACK.md`, improve your work, and ask again if needed.
6. When the class is accepted, open a pull request and merge it into `main`.

## Hint levels

If you are stuck, ask for hints in this order, and only go to the next level if you need it:

1. A guiding question.
2. A pointer to the right documentation section.
3. A description of the approach, without code.
4. A small example of a *similar* problem (never the exact solution).

## Rules

- Everything you produce (file names, code, comments, commits, docs) is written in English.
- No copy-paste solutions. If you copy code from the docs, you must be able to explain every line.
- Never commit secrets. `.env` stays out of Git.

See `COURSE-MAP.md` for the full syllabus.
