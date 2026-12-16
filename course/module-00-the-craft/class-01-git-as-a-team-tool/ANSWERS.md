**A1.** In your own words, explain the difference between a *branch* and a *commit*. Why is creating a branch cheap?

Un *branch* es una bifuracion del codigo que se crea para poder implementar cambios y/o arreglos de forma separada al repositorio completo del codigo. Esto disminuye la posibilidad de conflictos, sobreescrituras y permite definir un scope de trabajo acotado y bien especifico.

Por otro lado, un *commit* es el compromiso de cambios que se implementaron y que quedaron disponibles para poder ser integrados al branch prinicpal. Un commit es simplemente un compromiso de cambio que queda en los registros para poder luego integrarse a otros cambios y "mergearlos" con el branch principal a traves de un push (al repositorio remoto) y un merge una vez creado el pull request.

**A2.** Draw (with text or ASCII art) the commit graph for this story

El camino general es:
```
crear breanch -> se introducen los cambios -> se agregan los cambios a stage -> se comitean los cambios con un mensaje descriptivo
```

Para el caso del ejemplo:
```
1. `main` has commits C1 and C2.
2. You create `feature` from C2 and make commits F1 and F2.
3. Meanwhile, someone adds commit C3 to `main`.
4. You merge `feature` into `main`.
```

Desde el branch `main` -> se crea el branch `feature` -> se agregan los cambios F1 y F2 -> se agregan a stage los cambios -> se comitean los cambios F1 y F2 -> Se hace merge a main
Desde el branch `main` -> se agregan los cambios referidos a C3 -> se agregan a stage los cambios -> se comitean los cambios C3

**A3.** `git pull` does two things. Which? Why do some people prefer running `git fetch` first?

`git pull` trae los cambios del repositorio remoto y hace merge con el repositorio local. En cambio, `git fetch` solo trae los cambios y queda en manos del programador decidir como integrar esos cambios con su copia local.

---

## Part B: Practice in a throwaway repository

Comandos ejecutados
```
➜  ~ cd WebstormProjects 
➜  WebstormProjects mkdir git-sandbox && cd git-sandbox
➜  git-sandbox git init
Initialized empty Git repository in /Users/fabianlevin/WebstormProjects/git-sandbox/.git/
git-sandbox git:(main) touch partb_file.md
➜  git-sandbox git:(main) ✗ vim partb_file.md 
➜  git-sandbox git:(main) ✗ git add partb_file.md  
➜  git-sandbox git:(main) ✗ git commit -m "Se agrego el nombre del programador"
[main (root-commit) 1f447c4] Se agrego el nombre del programador
 1 file changed, 1 insertion(+)
 create mode 100644 partb_file.md
➜  git-sandbox git:(main) ✗ git add partb_file.md 
➜  git-sandbox git:(main) ✗ git commit -m "Se agrego el mail del programador"
[main dc6225d] Se agrego el mail del programador
 1 file changed, 1 insertion(+)
➜  git-sandbox git:(main) ✗ git commit -m "Se agrego el lugar de nacimiento del programador"
[main 6f3cacb] Se agrego el lugar de nacimiento del programador
 1 file changed, 1 insertion(+)
➜  git-sandbox git:(main) git log
commit 6f3cacbe6c52de76d8a35e0cef825e76469afd63 (HEAD -> main)
Author: Fabian Andres Levin <fabianlevin88@hotmail.com>
Date:   Wed Dec 16 14:58:28 2026 -0300

    Se agrego el lugar de nacimiento del programador

commit dc6225d3084db0e438bf589266f539c3fc03ac21
Author: Fabian Andres Levin <fabianlevin88@hotmail.com>
Date:   Wed Dec 16 14:57:30 2026 -0300

    Se agrego el mail del programador

commit 1f447c44373c85e3f5067b68cc115b53277974bb
Author: Fabian Andres Levin <fabianlevin88@hotmail.com>
Date:   Wed Dec 16 14:56:32 2026 -0300
```

**B2. Provoke and resolve a conflict.**
```
➜  git-sandbox git:(main) git checkout -b feature-a
Switched to a new branch 'feature-a'
➜  git-sandbox git:(feature-a) vim partb_file.md 
➜  git-sandbox git:(feature-a) ✗ git add partb_file.md 
➜  git-sandbox git:(feature-a) ✗ git commit -m "Se actualizo el mail del programador"
[feature-a ed754bd] Se actualizo el mail del programador
 1 file changed, 1 insertion(+), 1 deletion(-)
➜  git-sandbox git:(main) git merge feature-a 
Updating 6f3cacb..ed754bd
Fast-forward
 partb_file.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)

No se genero ningun conflicto
```

**B3. Rebase.**
```
➜  git-sandbox git:(main) git checkout -b feature-b
Switched to a new branch 'feature-b'
➜  git-sandbox git:(feature-b) git checkout main
Switched to branch 'main'
➜  git-sandbox git:(main) vim partb_file.md 
➜  git-sandbox git:(main) ✗ git add partb_file.md 
➜  git-sandbox git:(main) ✗ git commit -m "Se agrego la fecha de nacimiento del programador"
[main 60139c5] Se agrego la fecha de nacimiento del programador
 1 file changed, 1 insertion(+)
➜  git-sandbox git:(feature-b) vim partb_file.md 
➜  git-sandbox git:(feature-b) ✗ git add partb_file.md 
➜  git-sandbox git:(feature-b) ✗ git commit -m "Se agrego la edad del programador"
[feature-b a9ef47d] Se agrego la edad del programador
 1 file changed, 1 insertion(+)
➜  git-sandbox git:(feature-b) vim partb_file.md 
➜  git-sandbox git:(feature-b) ✗ git add partb_file.md 
➜  git-sandbox git:(feature-b) ✗ git commit -m "Se agrego el club del cual es hincha"
[feature-b 3ae90a7] Se agrego el club del cual es hincha
 1 file changed, 1 insertion(+)
➜  git-sandbox git:(main) git rebase feature-b
Auto-merging partb_file.md
CONFLICT (content): Merge conflict in partb_file.md
error: could not apply 60139c5... Se agrego la fecha de nacimiento del programador
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
hint: You can instead skip this commit: run "git rebase --skip".
hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
hint: Disable this message with "git config set advice.mergeConflict false"
Could not apply 60139c5... # Se agrego la fecha de nacimiento del programador
```

**B4. Undo.** For each situation, run the right command and write which one you chose and why:
```
➜  git-sandbox git:(3ae90a7) ✗ vim partb_file.md 
➜  git-sandbox git:(3ae90a7) ✗ git add partb_file.md 
➜  git-sandbox git:(3ae90a7) ✗ git commit -m "Se resolvio el conflicto surgido del rebase"
[detached HEAD ca8af07] Se resolvio el conflicto surgido del rebase
 1 file changed, 1 insertion(+)
➜  git-sandbox git:(ca8af07) git restore partb_file.md
➜  git-sandbox git:(ca8af07) git status
interactive rebase in progress; onto 3ae90a7
Last command done (1 command done):
   pick 60139c5 # Se agrego la fecha de nacimiento del programador
No commands remaining.
You are currently editing a commit while rebasing branch 'main' on '3ae90a7'.
  (use "git commit --amend" to amend the current commit)
  (use "git rebase --continue" once you are satisfied with your changes)

nothing to commit, working tree clean
➜  git-sandbox git:(main) git log
commit ca8af0749d25129666fb9d0bf42a3b90e111858c (HEAD -> main)
Author: Fabian Andres Levin <fabianlevin88@hotmail.com>
Date:   Wed Dec 16 15:10:35 2026 -0300

    Se resolvio el conflicto surgido del rebase

➜  git-sandbox git:(main) ✗ git status
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        partb_new_file.md

nothing added to commit but untracked files present (use "git add" to track)
➜  git-sandbox git:(main) ✗ git add partb_new_file.md 
➜  git-sandbox git:(main) ✗ git status
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   partb_new_file.md
➜  git-sandbox git:(main) ✗ git restore --staged partb_new_file.md
➜  git-sandbox git:(main) ✗ git status
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        partb_new_file.md

nothing added to commit but untracked files present (use "git add" to track)

➜  git-sandbox git:(main) ✗ git commit --amend  
[main a39b5ec] Se resolvio el conflicto surgido del rebase y queda resulto el problema
 Date: Wed Dec 16 15:10:35 2026 -0300
 1 file changed, 1 insertion(+)
Se resolvio el conflicto surgido del rebase y queda resulto el problema

# Please enter the commit message for your changes. Lines starting
# with '#' will be ignored, and an empty message aborts the commit.
#
# Date:      Wed Dec 16 15:10:35 2026 -0300
#
# On branch main
# Changes to be committed:
#       modified:   partb_file.md
#
# Untracked files:
#       partb_new_file.md
#
~                                                                                                                                                                                                                
~                                                                                                                                                                                                                
-- INSERT --

punto 4 y 5 no los puedo ejecutar por que no puedo hacer push a un repositorio remoto desde esa carpeta
```

**B5. The leaked secret (thinking exercise).** You pushed a commit that contains a fake API key `sk-fake-123`. Nobody has seen it yet.
- Write the ordered list of steps you would take, and explain why the order matters.
- Why is a new commit deleting the key not enough?

Aca dejo la lista de acciones que haria para poder borrar un secreto de un api key que se fue por error en un push al repositorio remoto
1. Rotar la API key (urgente).
2. Borrar el commit local para que, a pesar de que la consigna dice que nadie lo vio, no lo pueda ver en el futuro al revisar los logs de commits anteriores.
3. Borrar el push que se creo en el repositorio remoto.
4. Borrar el branch que contiene el commit que contiene la API key.

Crear un nuevo commit borrando la API key no es suficiente dibo a que sigue existiendo en la historia de los commits.

**C4.** Look at `.gitignore` in the root. Explain in `ANSWERS.md` what 3 entries do and why they matter for this project.
node_modules/
* Contiene las librerias de node que se instalan con npm install para usar en el proyecto.
.git/
* Contiene los archivos de git que se generan al clonar el repositorio.
.idea/
* Contiene los archivos de la IDE que se usan para desarrollar el proyecto.



