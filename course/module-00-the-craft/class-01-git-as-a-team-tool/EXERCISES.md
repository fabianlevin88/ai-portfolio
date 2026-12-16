# Exercises: Class 0.1

Write your answers in `ANSWERS.md` (create it in this folder). Use English.

**Branch for this class:** `class/0.1-git`. Create it from `main` before you start. Your commits and your pull request are part of the exercise.

---

## Part A: Understand the model (no commands needed)

**A1.** In your own words, explain the difference between a *branch* and a *commit*. Why is creating a branch cheap?

**A2.** Draw (with text or ASCII art) the commit graph for this story and write it in `ANSWERS.md`:

1. `main` has commits C1 and C2.
2. You create `feature` from C2 and make commits F1 and F2.
3. Meanwhile, someone adds commit C3 to `main`.
4. You merge `feature` into `main`.

Mark where `main`, `feature` and `HEAD` point at the end. Then draw the same story but integrating with **rebase** instead of merge. What is different about the graph?

**A3.** `git pull` does two things. Which? Why do some people prefer running `git fetch` first?

---

## Part B: Practice in a throwaway repository

Create a new folder **outside** `ai-portfolio` (for example `~/git-sandbox`) and run `git init` there. Nothing from this part is committed to your portfolio.

**B1. Branches and history.**
1. Create a file and make 3 commits on `main` using Conventional Commits.
2. Create a branch `feature-a`, make 2 commits.
3. Show the history as a graph in your terminal (find the right flags for `git log`). Copy the output into `ANSWERS.md`.

**B2. Provoke and resolve a conflict.**
1. On `main` and on `feature-a`, change the **same line** of the same file in different ways.
2. Merge `feature-a` into `main` and let it conflict.
3. Resolve it by hand. In `ANSWERS.md`, describe: what Git wrote into the file, how you decided what to keep, and which commands you used to finish the merge.

**B3. Rebase.**
1. Create `feature-b` from an older commit of `main`, with 2 commits.
2. Make `main` move forward with one more commit.
3. Rebase `feature-b` onto `main`.
4. Compare the graph before and after. Explain in `ANSWERS.md` why the commit hashes of `feature-b` changed.

**B4. Undo.** For each situation, run the right command and write which one you chose and why:
1. You edited a file and want to discard the change.
2. You staged a file by mistake and want to unstage it.
3. You made a commit with a typo in the message and have not pushed.
4. You want to undo a commit that is already pushed and shared.
5. You ran something that lost a commit. Use `reflog` to find and recover it.

**B5. The leaked secret (thinking exercise).** You pushed a commit that contains a fake API key `sk-fake-123`. Nobody has seen it yet.
- Write the ordered list of steps you would take, and explain why the order matters.
- Why is a new commit deleting the key not enough?

---

## Part C: Apply it to your portfolio

**C1.** In `ai-portfolio`, on branch `class/0.1-git`, add this class's `ANSWERS.md` and make **at least 3 commits** that follow Conventional Commits (split the work in a way that makes sense, do not make them artificial).

**C2.** Push the branch and open a **pull request** into `main` on GitHub. The PR description must include:
- What changes and **why**.
- How you verified it.
- One thing you want the reviewer to look at carefully.

**C3.** Add a `.github/pull_request_template.md` with a template for your future PRs (sections of your choice, in English).

**C4.** Look at `.gitignore` in the root. Explain in `ANSWERS.md` what 3 entries do and why they matter for this project.

---

## Acceptance criteria

- [ ] `ANSWERS.md` answers A1 to A3, B1 to B5 and C4 in your own words.
- [ ] Graph drawings and terminal outputs are included where requested.
- [ ] At least 3 commits on `class/0.1-git`, all in Conventional Commits format, each with one clear idea.
- [ ] A pull request is open with a meaningful description.
- [ ] A PR template exists in `.github/`.
- [ ] No secrets, `.env` or `node_modules` in the repository.

## Self-check questions (you will be asked these in interviews)

1. When would you use `revert` and when `reset`?
2. Why should you not rebase a branch other people are using?
3. What makes a pull request easy to review?

## When you finish

Tell me "class 0.1 done" and I will review your `ANSWERS.md`, your commit history and your PR. I will write my feedback in `FEEDBACK.md` in this folder.
