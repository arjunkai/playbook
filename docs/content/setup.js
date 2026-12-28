PB.setup = {
 "line": "You can skip this page at first. Come back when Claude keeps forgetting what you told it, when your folders get messy, or before you let it work through the night.",
 "parts": [
  {
   "id": "folder",
   "t": "The folder of an app",
   "l": "Three pages and a few folders. Good names do most of the work: from the names alone, a model found the right file for 79 of 100 faults. [Why](#/research/names-carry)",
   "pair": {
    "before": "ed-messy.jpg",
    "after": "ed-tidy.jpg",
    "beforeT": "After a month without a plan",
    "afterT": "The same app, in order",
    "alt": "A small made-up app in VS Code. On the left the usual mess: four hand-over notes, three plans, pictures from tests. On the right the same app in this order."
   },
   "list": [
    "Every test picture, log and try goes into `scratch`. All of it may be thrown away.",
    "Nothing is called “old”, “v2” or “final”. Git keeps the old ones.",
    "More than about twenty things in a folder: make a new level.",
    "Never move or rename a project folder: Claude’s memory of it hangs on the path."
   ],
   "file": "The order",
   "code": "my-app/\n  README.md        what it is and how to start it, for people\n  CLAUDE.md        what Claude can't see in the code\n  NOW.md           what is true today, and what comes next\n  src/             the app, its tests beside the code\n  scripts/         tools you run by hand\n  docs/\n    one-page.md    what it is, and what it isn't\n    plans/         one file for each job; finished ones in done/\n    decisions/     one file each: 0001-only-one-page.md\n    research/      what was found out, with addresses\n    design/        the look that was picked, its parts, every moment\n  scratch/         test pictures, tries, logs. Git ignores it\n  .claude/         rules for one part of the code, side copies",
   "who": "Useful from the first app on",
   "open": true
  },
  {
   "id": "editor",
   "t": "The file list in the editor",
   "l": "Nothing is moved. Side files fold under their main file, and what only tools need is hidden. Idea Tryouts’s list went from 39 rows to 23.",
   "list": [
    "A small arrow shows a file with others folded in it. **Open it before you delete or move that file**, or all of them go.",
    "One window for each app. The files at the side, the talk with Claude as a tab in the middle.",
    "These lines work in VS Code and in Cursor: open the settings as a file. If it is empty, paste everything. If not, leave out the first and the last bracket, and put the rest in with what is there."
   ],
   "file": "settings.json of the editor",
   "code": "{\n  \"explorer.fileNesting.enabled\": true,\n  \"explorer.fileNesting.expand\": false,\n  \"explorer.fileNesting.patterns\": {\n    \"*.md\": \"${capture}-*.md, old-${capture}*.md\",\n    \"README.md\": \"LICENSE*, CHANGELOG*, CONTRIBUTING*, CITATION*, SECURITY*, CODE_OF_CONDUCT*, ASSETS.md\",\n    \"CLAUDE.md\": \"AGENTS.md, CLAUDE.local.md, .impeccable.md, .mcp.json, .cursorrules, skills-lock.json\",\n    \"package.json\": \"package-lock.json, pnpm-*.yaml, yarn.lock, bun.lock*, .npmrc, .nvmrc, tsconfig*.json, biome.json*, eslint.config.*, .prettierrc*, vite.config.*, vitest.config.*, playwright.config.*, postcss.config.*, tailwind.config.*, wrangler.*\",\n    \"pyproject.toml\": \"uv.lock, poetry.lock, requirements*.txt, setup.*, pytest.ini, ruff.toml, .python-version, MANIFEST.in\",\n    \".gitignore\": \".gitattributes, .gitmodules, .git-blame*, .worktreeinclude\",\n    \".env\": \".env.*\",\n    \"*.ts\": \"${capture}.js, ${capture}.d.ts, ${capture}.test.ts, ${capture}.spec.ts\",\n    \"*.tsx\": \"${capture}.ts, ${capture}.test.tsx\"\n  },\n  \"explorer.autoReveal\": false,\n  \"files.exclude\": {\n    \"**/node_modules\": true,\n    \"**/.playwright-mcp\": true,\n    \"**/__pycache__\": true,\n    \"**/.pytest_cache\": true,\n    \"**/.ruff_cache\": true,\n    \"**/.cache_ggshield\": true\n  },\n  \"search.exclude\": {\n    \"**/package-lock.json\": true\n  }\n}",
   "who": "Nice to have"
  },
  {
   "id": "me",
   "t": "One page about how you work",
   "l": "The one file that is read in every project. Without it, 59 things had to be said again in four weeks, because [each project kept its own notes](#/research/notes-dont-hold). Write down only what Claude can’t know.",
   "list": [
    "Copy it, put your name in, and take out what isn’t true for you.",
    "It belongs in a file `CLAUDE.md` in the folder `.claude` of your user folder. Tell Claude “put this there”, and it does.",
    "Under a page. When a line goes in, another goes out.",
    "Say how much is enough. Claude does what the page asks for on every small wish. arjunkai’s page made small wishes 2.3 times as expensive, until it said how much is enough. [What was measured](#/research/page-cost)"
   ],
   "file": "~/.claude/CLAUDE.md",
   "code": "# How I work\n\nI'm <name>. I make my own apps with you. I judge what I can see and press, not the code.\n\n## Talking to me\n- Begin with the answer: does it work, what is left, what do I have to do. Short, everyday words.\n- Read every message I send while you work, carry on, and answer each one before you finish. It is a stop only if it says stop.\n- If my wish can be read in two ways, ask first: once, all questions in one short list, each with the answer you would take. After that decide for yourself and tell me what you decided.\n- Before you act, check what I just said against the project and against what you told me. If something doesn't fit, say so first, and why.\n- \"Done\" means that you opened it and saw it work. Say plainly what you did not check.\n\n## My yes comes first\nAnything other people will see or get, anything that costs money, and deleting what you didn't make. Never open or print passwords and keys.\n\n## Making things\n- Don't change how an app looks before I have picked from samples I can press.\n- Build the smallest thing that does the main job. What I didn't ask for goes on a list for later.\n- Words on a screen: what a newcomer would say, one line where one is enough.\n- After a small change, try it once in the running app. For a new part, and for what goes out to others, try everything that comes after it, to the last result.\n\n## Working\n- One job in a chat, in the app's own folder. Read NOW.md first if there is one, and write it anew when a larger piece is done or I say that we stop, not after every wish: what is true today, what comes next, what I turned down.\n- When the notes and the code disagree, follow the code, and tell me where they do.\n\n## This computer\n- <what always bites here: too little memory, a missing program>",
   "who": "So that you don’t have to say things twice"
  },
  {
   "id": "locks",
   "t": "Locks, and a night that isn’t lost",
   "l": "A rule in the notes is kept about three times in four; a lock is kept every time. So the few things that must never happen go here. The first two lines under “env” make Claude wait when your usage limit runs out, and go on by itself: without them arjunkai lost nine hours of a night. [Why locks](#/research/enforce)",
   "list": [
    "You have a settings file already? Then don’t paste over it. Give this text to Claude and say: add these lines to my settings and keep everything else.",
    "“Deny” is for what must never happen. “Ask” is for what may happen with your yes.",
    "The lock stops at four agents; two at once is what to ask for, so that the usage limit lasts.",
    "They count from the next chat on. On a laptop the lid stays open at night."
   ],
   "file": "~/.claude/settings.json",
   "code": "{\n  \"env\": {\n    \"CLAUDE_CODE_RETRY_WATCHDOG\": \"1\",\n    \"CLAUDE_CODE_RETRY_WATCHDOG_MAX_USAGE_LIMIT_WAIT_MS\": \"21600000\",\n    \"CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS\": \"4\"\n  },\n  \"permissions\": {\n    \"deny\": [\n      \"Read(//**/.env)\",\n      \"Read(//**/.env.local)\",\n      \"Bash(git push --force*)\",\n      \"Bash(git push * --force*)\",\n      \"Bash(git push -f*)\",\n      \"Bash(git push * -f*)\"\n    ],\n    \"ask\": [\n      \"Bash(gh repo edit *--visibility*)\",\n      \"Bash(gh repo create *--public*)\"\n    ]\n  }\n}",
   "who": "If your app has other users, or works at night"
  },
  {
   "id": "skills",
   "t": "Only the skills you use",
   "l": "Every skill is described to Claude at the start of every session. arjunkai’s set-up offered 93; in two months 29 had been used. With 202 installed, a test came out 21 points worse, mostly because the right one wasn't picked. [Why](#/research/skill-crowd)",
   "list": [
    "Type `/skills` and press space on one until it says “user-only”: Claude no longer sees it, and you can still type its name.",
    "Before you keep a new one, do the same job three times with it and without it."
   ],
   "who": "If you have installed skills"
  }
 ]
};
