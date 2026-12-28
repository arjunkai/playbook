### Keep every version of my app (`keep-versions`)
**When:** Once for each app, before the first line is built. Also for an app that exists already. People also say: git github version control save backup history undo install commit repository.

```text
Set this folder up so that every version of {name} is kept, with Git. I don't know Git: do it for me, and tell me in plain words what you did.

1. Is Git on this computer? If not, lead me through the install one step at a time (Windows: the installer from git-scm.com; Mac: xcode-select --install).
2. Start it in this folder. First write a .gitignore, so that keys, passwords, .env files, other people's data and test pictures never go in. Show me what does go in before you save the first version.
3. Save the first version.

From now on, save a version each time something works, with one line that says what changed, in words I understand. Before anything risky, save first and try it on a branch. Never throw a version away. Write that into CLAUDE.md in two lines.
```

Can be added (Also a private copy online; For the day the computer breaks. Free on GitHub):

```text
Then make a private copy on GitHub. Lead me through the account, and check that the repository is private. Before the first upload, look through everything, older versions too, for keys, passwords and other people's data. Upload after each version that works. Never make it public without asking me.
```

A branch is a second copy inside Git, to try things on; the app you use stays as it is.
