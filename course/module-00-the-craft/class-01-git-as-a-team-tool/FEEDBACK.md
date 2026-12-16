# Feedback: Class 0.1 (Git as a team tool)

**Status: needs another round.** You did real hands-on work and the foundations are visible. A few important parts are incomplete or went in a different direction than the exercise, and some things break the course rules. Nothing here is hard to fix.

## What went well

- You practiced in a real terminal and pasted real output. That is the right way to learn Git.
- `git restore --staged` and `git commit --amend` were the right tools for the situations where you used them.
- In B5, putting **"rotate the API key"** first is exactly the right priority. Many experienced engineers get this wrong.
- You pushed the branch, opened PR #1 and created the template file in the right path (`.github/pull_request_template.md`).
- Your answer to A3 (pull = fetch + merge, and fetch leaves the decision to you) is correct.

## Must fix before this class is accepted

### 1. Language rule
`ANSWERS.md`, all commit messages and the PR template are in Spanish. In this course everything you produce is in English (it is also free interview practice).
- Question: your branch is personal and the PR is not merged yet. Is this one of the cases where rewriting history is acceptable? Why?
- Reading: Pro Git, chapter 7.6 "Rewriting History".
- Think about: after rewriting, what is the safest way to update the remote branch?

### 2. Commit messages (exercise C1)
All 4 commits are free-form text. The exercise asks for Conventional Commits, each with **one clear idea**.
- `e4314cb` ("the whole `course` folder") mixes the course material, the class and more. Ask yourself: what are the separate ideas in that commit?
- The last message is very long. What belongs in the first line and what belongs in the body?
- Also: why are the `01-summarizer` files inside the pull request of a Git class? What does "one idea per PR" suggest?

### 3. Pull request description (C2)
PR #1 says "No description provided". It must include: what changes and **why**, how you verified it, and one thing you want the reviewer to look at carefully. A good title also follows the same style as commits.

### 4. PR template (C3)
The file contains one sentence, not a template. You wrote that you do not know what it is for, so here is the question to investigate: *what does GitHub do with this file when someone opens a new pull request?* Then design a template with sections that would have helped you write the description of PR #1.

### 5. Part A is incomplete
- **A1:** "Branch" is described as a bifurcation of the code, and "commit" as a commitment. Check the theory again: what does Git actually *store* in a commit? What *is* a branch at the technical level? The question "why is creating a branch cheap?" is not answered. Your current explanation does not make it clear.
- **A2:** The graph is missing. You wrote a sequence of steps; the exercise asks for circles and arrows. Draw the graph for merge **and** for rebase. How many parents does the merge commit have? Where do `main`, `feature` and `HEAD` point at the end?

### 6. Part B did not follow the exercise
- **B1:** you used plain `git log`. The exercise asks for the graph view of the history. Check the options of `git log`.
- **B2 (conflict):** Git did a *fast-forward* and no conflict happened. Why? What must be true about `main` for Git to be unable to fast-forward? Repeat the exercise changing the **same line** in both branches, as step 1 requires.
- **B3 (rebase):** the command was run from `main` with `git rebase feature-b`. Which branch moved? Which branch's commits received new hashes? The goal was the opposite direction, and there is a common rule about never rebasing `main`. Also, after resolving the conflict you ran `git commit`; Git's own hint told you a different command. Read the hint again. The comparison of the graph before and after, and the explanation of why the hashes changed, are still missing.
- **B4 (undo):** items 4 and 5 were skipped because you cannot push from the sandbox. Think about it: does `git revert` need a remote? Does `git reflog`? Also, item 1 ran on a clean working tree, so it did not discard anything. For each of the 5 items, write which command you chose **and why**.

### 7. B5: the secret
Good first step. The remaining steps have problems to think about:
- Deleting the *local* commit: does that change what is on GitHub?
- "Delete the push": is that something that exists? What can you actually do to a remote branch?
- If the branch is deleted on GitHub, are the commits gone for everyone (forks, clones, pull request references, cached views)? Search the GitHub documentation about *removing sensitive data from a repository*.
- "Nobody has seen it": why is it still dangerous to assume that? Think about automated scanners.
- You did not explain **why the order matters**, which the exercise asked.
- Why is a new commit that deletes the key not enough? You are right that it stays in history; add *how* someone could find it.

### 8. C4: `.gitignore`
- I searched `.gitignore` and there is no `.git/` entry. Check it. Also: why is `.git/` never tracked even without an entry?
- The exercise asks why each entry **matters for this project**. Your answers describe what each folder is. Pick `.env` for one of the three: it is the most important entry for this project. Why?

### 9. Uncommitted work
`git status` shows `ANSWERS.md` modified with changes that are not committed (they are not in the PR). Check what is missing.

## Questions to answer in ANSWERS.md (interview practice)

1. When would you use `revert` and when `reset`?
2. Why should you not rebase a branch other people are using?
3. What makes a pull request easy to review?

## Next step

Fix the points above (in English), push the new commits, and write "class 0.1 review 2". I will review again. If you get stuck on any point, ask for a hint and tell me which one.
