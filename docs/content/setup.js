PB.setup = {
 "line": "You can skip this page at first. Come back when Claude keeps forgetting what you told it, when your folders get messy, or before you let it work through the night.",
 "parts": [
  {
   "id": "folder",
   "t": "Your app’s folder",
   "l": "Three pages and a few folders. Good file names do most of the work: going by names alone, a model found the right file for 79 of 100 bugs. [Why](#/research/names-carry)",
   "pair": {
    "before": "ed-messy.jpg",
    "after": "ed-tidy.jpg",
    "beforeT": "After a month without a plan",
    "afterT": "The same app, in order",
    "alt": "A small made-up app in VS Code. On the left the usual mess: four hand-over notes, three plans, pictures from tests. On the right the same app in this order."
   },
   "list": [
    "Put every test screenshot, log and experiment in `scratch`. You can delete all of it any time.",
    "Don’t call files “old”, “v2” or “final”. Git keeps the old versions.",
    "If a folder has more than about twenty things in it, add a subfolder.",
    "Don’t move or rename a project folder. Claude’s memory of the project is tied to its path."
   ],
   "file": "The order",
   "code": "my-app/\n  README.md        what it is and how to start it, for people\n  CLAUDE.md        what Claude can't see in the code\n  NOW.md           what is true today, and what comes next\n  src/             the app, its tests beside the code\n  scripts/         tools you run by hand\n  docs/\n    one-page.md    what it is, and what it isn't\n    plans/         one file for each job; finished ones in done/\n    decisions/     one file each: 0001-only-one-page.md\n    research/      what was found out, with addresses\n    design/        the look that was picked, its parts, every moment\n  scratch/         test pictures, tries, logs. Git ignores it\n  .claude/         rules for one part of the code, side copies",
   "who": "Useful from your first app on",
   "open": true
  },
  {
   "id": "editor",
   "t": "A tidy file list",
   "l": "No files are moved. Small files fold under the main file they belong to, and files only tools need are hidden. Idea Tryouts’s list went from 39 rows to 23.",
   "list": [
    "A small arrow means other files are folded under this one. **Open it before you delete or move the file**, or they all go with it.",
    "Use one window per app, with the files on the side and the Claude chat as a tab in the middle.",
    "These settings work in VS Code and Cursor. Open the settings as a file. If it’s empty, paste everything. If it isn’t, leave out the first and last bracket and add the rest to what’s there."
   ],
   "file": "settings.json of the editor",
   "code": "{\n  \"explorer.fileNesting.enabled\": true,\n  \"explorer.fileNesting.expand\": false,\n  \"explorer.fileNesting.patterns\": {\n    \"*.md\": \"${capture}-*.md, old-${capture}*.md\",\n    \"README.md\": \"LICENSE*, CHANGELOG*, CONTRIBUTING*, CITATION*, SECURITY*, CODE_OF_CONDUCT*, ASSETS.md\",\n    \"CLAUDE.md\": \"AGENTS.md, CLAUDE.local.md, .impeccable.md, .mcp.json, .cursorrules, skills-lock.json\",\n    \"package.json\": \"package-lock.json, pnpm-*.yaml, yarn.lock, bun.lock*, .npmrc, .nvmrc, tsconfig*.json, biome.json*, eslint.config.*, .prettierrc*, vite.config.*, vitest.config.*, playwright.config.*, postcss.config.*, tailwind.config.*, wrangler.*\",\n    \"pyproject.toml\": \"uv.lock, poetry.lock, requirements*.txt, setup.*, pytest.ini, ruff.toml, .python-version, MANIFEST.in\",\n    \".gitignore\": \".gitattributes, .gitmodules, .git-blame*, .worktreeinclude\",\n    \".env\": \".env.*\",\n    \"*.ts\": \"${capture}.js, ${capture}.d.ts, ${capture}.test.ts, ${capture}.spec.ts\",\n    \"*.tsx\": \"${capture}.ts, ${capture}.test.tsx\"\n  },\n  \"explorer.autoReveal\": false,\n  \"files.exclude\": {\n    \"**/node_modules\": true,\n    \"**/.playwright-mcp\": true,\n    \"**/__pycache__\": true,\n    \"**/.pytest_cache\": true,\n    \"**/.ruff_cache\": true,\n    \"**/.cache_ggshield\": true\n  },\n  \"search.exclude\": {\n    \"**/package-lock.json\": true\n  }\n}",
   "who": "Nice to have"
  },
  {
   "id": "me",
   "t": "One page about how you work",
   "l": "Claude reads this file in every project. Without it, 59 things had to be said again in four weeks, because [each project kept its own notes](#/research/notes-dont-hold). Only write down what Claude can’t know.",
   "list": [
    "Copy it, put your name in, and delete anything that isn’t true for you.",
    "It goes in a file called `CLAUDE.md` in the `.claude` folder of your user folder. Tell Claude “put this there” and it will.",
    "Keep it under a page. When you add a line, take another one out.",
    "Say how much checking is enough, because Claude follows this page for every small request. arjunkai’s page made small requests 2.3 times as expensive until it did. [What was measured](#/research/page-cost)"
   ],
   "file": "~/.claude/CLAUDE.md",
   "code": "# How I work\n\nI'm <name>. I make my own apps with you. I judge what I can see and press, not the code.\n\n## Talking to me\n- Begin with the answer: does it work, what is left, what do I have to do. Short, everyday words.\n- Read every message I send while you work, carry on, and answer each one before you finish. Stop only if a message says stop.\n- If my request can be read in two ways, ask first: once, all questions in one short list, each with the answer you would take. After that decide for yourself and tell me what you decided.\n- Before you act, check what I just said against the project and against what you told me. If something doesn't fit, say so first, and why.\n- \"Done\" means that you opened it and saw it work. Say plainly what you did not check.\n\n## My yes comes first\nAnything other people will see or get, anything that costs money, and deleting what you didn't make. Never open or print passwords and keys.\n\n## Making things\n- Don't change how an app looks before I have picked from samples I can press.\n- Build the smallest thing that does the main job. What I didn't ask for goes on a list for later.\n- Words on a screen: the standard wording that well-known apps use for the same thing, one line where one is enough.\n- After a small change, try it once in the running app. For a new part, and for what goes out to others, try everything that depends on it, through to the final result.\n\n## Working\n- One job in a chat, in the app's own folder. Read NOW.md first if there is one, and rewrite it when a larger piece is done or I say that we stop, not after every request: what is true today, what comes next, what I turned down.\n- When the notes and the code disagree, follow the code, and tell me where they do.\n\n## This computer\n- <what keeps causing trouble here: too little memory, a missing program>",
   "who": "So you don’t have to repeat yourself"
  },
  {
   "id": "locks",
   "t": "Locks for things that must never happen",
   "l": "Claude follows a rule in the notes about three times out of four. A lock works every time, so use locks for the few things that must never happen. The first two lines under “env” make Claude wait when your usage limit runs out and continue by itself. Without them arjunkai lost nine hours of a night. [Why locks](#/research/enforce)",
   "list": [
    "If you already have a settings file, don’t paste over it. Give Claude this text and say: add these lines to my settings and keep everything else.",
    "“Deny” is for things that must never happen. “Ask” is for things that need your yes first.",
    "The lock allows four agents at most. Only ask for two at once, so the usage limit lasts.",
    "The settings apply from your next chat on. On a laptop, leave the lid open at night."
   ],
   "file": "~/.claude/settings.json",
   "code": "{\n  \"env\": {\n    \"CLAUDE_CODE_RETRY_WATCHDOG\": \"1\",\n    \"CLAUDE_CODE_RETRY_WATCHDOG_MAX_USAGE_LIMIT_WAIT_MS\": \"21600000\",\n    \"CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS\": \"4\"\n  },\n  \"permissions\": {\n    \"deny\": [\n      \"Read(//**/.env)\",\n      \"Read(//**/.env.local)\",\n      \"Bash(git push --force*)\",\n      \"Bash(git push * --force*)\",\n      \"Bash(git push -f*)\",\n      \"Bash(git push * -f*)\"\n    ],\n    \"ask\": [\n      \"Bash(gh repo edit *--visibility*)\",\n      \"Bash(gh repo create *--public*)\"\n    ]\n  }\n}",
   "who": "If other people use your app, or Claude works at night"
  },
  {
   "id": "skills",
   "t": "Only keep skills you use",
   "l": "Claude gets a description of every skill at the start of every session. arjunkai’s setup offered 93, and in two months 29 of them had been used. In one test, having 202 installed made the results 21 points worse, mostly because Claude didn’t pick the right one. [Why](#/research/skill-crowd)",
   "list": [
    "Type `/skills` and press space on a skill until it says “user-only”. Claude stops seeing it, but you can still type its name.",
    "Before you keep a new one, do the same job three times with it and three times without it."
   ],
   "who": "If you’ve installed skills"
  }
 ]
};
