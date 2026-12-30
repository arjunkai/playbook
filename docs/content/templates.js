PB.templates = [
 {
  "id": "claude-md",
  "group": "In every project",
  "title": "Project notes",
  "file": "CLAUDE.md",
  "when": "Claude reads this at the start of every chat, so keep it short.",
  "why": [
   "short-notes",
   "enforce"
  ],
  "text": "# {name}\n\n{what}. Used by {who}. The one job: {job}. It must never {never}.\n\n## Run it\n- start: `npm run dev`\n- all tests: `npm test`   one: `npm test -- <name>`\n- check before a commit: `npm run check`\n\n## Where things are\n- NOW.md                what is true today and what comes next. Read it first. Rewrite it when a larger piece is done or we stop, not after every request\n- docs/one-page.md      what it is and what it isn't\n- docs/decisions/       what was decided, one file each\n- docs/design/type.md   the design: sizes, colors, parts. Nothing else may be used\n- docs/design/map.md    every page and every moment\n- scratch/              every test picture, log and try goes here. Git ignores it\n\n## Rules that nobody can see from the code\n- <only what went wrong before, or would surprise a good programmer>\n- <one line each; if a check can enforce it, make the check and delete the line>\n\n## Done means\n- someone can use it from start to finish, and the final result is right\n- the tests pass, and there is one for the new feature\n- I have seen it: a picture, or how to try it in one minute",
  "note": "Stay under about 60 lines. Move the history to docs/decisions. Give how-tos their own file, with one line here that says when to read it. Once a month, delete anything a test already checks."
 },
 {
  "id": "one-page",
  "group": "In every project",
  "title": "The one page",
  "file": "docs/one-page.md",
  "when": "Write this before any code. You’ll measure everything else against it.",
  "why": [
   "plan-first"
  ],
  "text": "# {name}\n\n**What it is.** {what}.\n**Who, when, on what.** {who}.\n**The one job.** {job}.\n**It must never** {never}.\n\n**The first thing that has to work.** From … to … (the first thing someone can do with it, start to finish)\n**What is there already.** Data, examples, accounts:\n**Left out for now.**\n**It was worth it if** …",
  "note": "If it gets longer than a page, move something to “left out for now”."
 },
 {
  "id": "next",
  "group": "In every project",
  "title": "Where the project stands",
  "file": "NOW.md",
  "when": "One page at the top of the project. Rewrite it at the end of every chat, so the next one can read it first.",
  "why": [
   "notes-for-next",
   "now-history",
   "list-finished"
  ],
  "text": "# {name}: now\n\n<date>, commit <the last one>\n\n**What is true today**\n- What works, from the first press to the last result:\n- Design: docs/design/type.md\n\n**Jobs**\n1. …   to do      (done when …)\n2. …   taken by the laptop, branch …\n3. …   done       (the check that shows it, its commit)\n\n**Ruled out. Don't bring it back**\n- …   \"<your words>\"\n\n**Exactly**\n- start: …   port: …   test: …\n- must not be touched: …\n\n**Waits for me**\n- …   I would …",
  "note": "Keep it under a page and overwrite it each time, since Git keeps the old versions. The list of what’s done keeps two chats from doing the same work."
 },
 {
  "id": "decisions",
  "group": "In every project",
  "title": "Decisions",
  "file": "docs/decisions/0001-in-a-few-words.md",
  "when": "One small numbered file for each decision, so nobody decides it again in three weeks or undoes it by accident.",
  "why": [
   "names-carry"
  ],
  "text": "# <what we decided, in one line>\n\n2026-12-26\n\nWhy: …\nNot taken: … because …\nWe would change it if …",
  "note": "Put the decision in the file name, so you can find it without opening it. When a new one replaces an old one, say so at the top of the old one."
 },
 {
  "id": "turned-down",
  "group": "In every project",
  "title": "What I said no to",
  "file": "docs/turned-down.md",
  "when": "Hardly anyone keeps this list, but nothing saves more time in design.",
  "why": [
   "words-kept"
  ],
  "text": "# Turned down. Never propose again unless asked\n\n- 2026-12-26  <what it was>. \"<your words, exactly>\"\n\n# Liked\n- 2026-12-26  <what it was>. \"<your words, exactly>\"\n\n# Where two things I asked for contradict each other\n- not busy, but not bare",
  "note": "Write down your exact words and the date. A summary loses the part that matters."
 },
 {
  "id": "map-t",
  "group": "Design",
  "title": "Every screen",
  "file": "docs/design/map.md",
  "when": "Before you build the pages, and again when the app has grown.",
  "why": [
   "moments"
  ],
  "text": "# {name}: every page, every moment\n\nWhat must show, not how it looks. The smallest case first.\n\n## <name of the page>     (what someone comes here to find out; what they do next)\n| | Moment | What must show | What can be pressed | Built |\n|---|---|---|---|---|\n| 1 | nothing yet | | | |\n| 2 | the first one, its first second | | | |\n| 3 | one | | | |\n| 4 | the usual amount | | | |\n| 5 | a hundred, and the longest name | | | |\n| 6 | running | | | |\n| 7 | stopped halfway | | | |\n| 8 | failed, and why | | | |\n| 9 | finished while I look | | | |\n| 10 | finished while I was away | | | |\n| 11 | no network, app not answering | | | |\n| 12 | changed in another window | | | |\n\n## Rules for every page\n1. The title is the name of the page. News goes in the rows.\n2. One sentence under it at most, and only if someone would do something wrong without it.\n3. Show each number only once on a screen.\n4. Nothing moves by itself.\n5. Anything a click removes can be brought back with Undo. If it can't be brought back, the app asks first and says what will be lost, and the buttons say what they do.\n6. Every list has a plan for fifty and for a thousand: it scrolls, folds or can be searched. Nothing is pushed off the page.\n7. What someone typed is never lost without a question.",
  "note": "Then you can design and build by number: “show me R7”."
 },
 {
  "id": "type-t",
  "group": "Design",
  "title": "The design on one page",
  "file": "docs/design/type.md",
  "when": "As soon as you’ve said “this is the one”.",
  "why": [
   "freeze"
  ],
  "text": "# The design of {name}\n\nIn five lines what kind of design it is:\n\n| | dark | light |\n|---|---|---|\n| page, box, control | | |\n| text, quiet text, line | | |\n| the one color for what to press next | | |\n\nText: title .. / .., text .. / .., small .. / ..      weights: .. and ..\nRows .. high, corners .., spacing in steps of ..\n\n| Page | Modeled on (picture) |\n|---|---|\n\nFrozen on …. It changes only when I ask. A check guards it: …",
  "note": "Read the numbers from the design itself. Don’t fill them in from memory."
 },
 {
  "id": "release-t",
  "group": "Testing",
  "title": "Before you release a version",
  "file": "docs/release.md",
  "when": "Use it every time. It takes less time than explaining a bug to everyone who has it.",
  "why": [
   "who-is-affected",
   "whole-way"
  ],
  "text": "# Before {name} goes out\n\n- [ ] every test passes, none skipped without a reason\n- [ ] used once by hand from start to finish, in the packaged app: first click to final result\n- [ ] every new feature carried through to the last result, not only its own page\n- [ ] opened a file made with the version before\n- [ ] updated from the version people have, and gone back\n- [ ] numbers people act on worked out a second time by separate code\n- [ ] nothing in it that isn't mine to give: names, keys, real data\n- [ ] notes in plain words; if a bug touched results: who is affected, what to do\n- [ ] I said yes\n- [ ] afterwards: downloaded it like a stranger, and it runs\n\nNot checked this time: …",
  "note": "“Not checked this time” is the most useful line. Never leave it out."
 },
 {
  "id": "blind-t",
  "group": "Testing",
  "title": "Compare two ways fairly",
  "file": "docs/test-plan.md",
  "when": "Before you believe that something helps.",
  "why": [
   "own-tests"
  ],
  "text": "# Does … beat …?      (written before it ran)\n\n**Ways.** A: …   B: …   and the simplest way there is:\n**The same for all.** model, material, time, no help by hand\n**Cases.** … different ones\n**Who judges, without knowing which is which.** me; …\n**Counted.** time, tokens, bugs\n**It wins if** …            **otherwise we** …\n**What this can't show.** …",
  "note": "Fill in “it wins if” before you see any results. Once you’ve seen them, it’s easy to find reasons to believe what you were hoping for."
 },
 {
  "id": "night-t",
  "group": "Long jobs",
  "title": "A job for the night",
  "file": "docs/night.md",
  "when": "Before you leave Claude alone for hours.",
  "why": [
   "done-when"
  ],
  "text": "# Tonight\n\n**Goal.** What is there in the morning:\n**Done when.** Something it can check itself:\n**Order.** 1. …   2. …   3. …      (the most useful first; stopping after any of them leaves something whole)\n**May.** …\n**Must not.** publish, send, delete for good, touch real data, …\n**When stuck.** Take the safe way, write it down, go on. After two failed tries at the same thing, leave it.\n**Pace.** At most two agents at once, so that the usage limit lasts. An hourly timer that goes on with the work if a limit stopped it.\n**Writes to.** NOW.md, one line a step, with the check that shows it\n**In the morning.** One page: what I can open, what didn't work, what I decide",
  "note": "Put the steps in an order where stopping halfway still leaves you with something useful."
 }
];
