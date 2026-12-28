PB.templates = [
 {
  "id": "claude-md",
  "group": "In every project",
  "title": "The project's notes",
  "file": "CLAUDE.md",
  "when": "Claude reads it at the start of every chat, so every line in it costs something every time.",
  "why": [
   "short-notes",
   "enforce"
  ],
  "text": "# {name}\n\n{what}. Used by {who}. The one job: {job}. It must never {never}.\n\n## Run it\n- start: `npm run dev`\n- all tests: `npm test`   one: `npm test -- <name>`\n- check before a commit: `npm run check`\n\n## Where things are\n- NOW.md                what is true today and what comes next. Read it first. Write it anew when a larger piece is done or we stop, not after every wish\n- docs/one-page.md      what it is and what it isn't\n- docs/decisions/       what was decided, one file each\n- docs/design/type.md   the look: sizes, colours, parts. Nothing else may be used\n- docs/design/map.md    every page and every moment\n- scratch/              every test picture, log and try goes here. Git ignores it\n\n## Rules that nobody can see from the code\n- <only what was got wrong before, or would surprise a good programmer>\n- <one line each; if a check can enforce it, make the check and delete the line>\n\n## Done means\n- somebody can go the whole way, and what comes out at the end is right\n- the tests pass, and there is one for the new way\n- I have seen it: a picture, or how to try it in one minute",
  "note": "Keep it under about 60 lines. History goes to docs/decisions, how-tos go to their own file with one line here that says when to read it. Once a month, delete what a check enforces by now."
 },
 {
  "id": "one-page",
  "group": "In every project",
  "title": "The one page",
  "file": "docs/one-page.md",
  "when": "Written before any code. Everything later is measured against it.",
  "why": [
   "plan-first"
  ],
  "text": "# {name}\n\n**What it is.** {what}.\n**Who, when, on what.** {who}.\n**The one job.** {job}.\n**It must never** {never}.\n\n**The first way through.** From … to … (the first thing somebody can do with it, start to end)\n**What is there already.** Data, examples, accounts:\n**Left out for now.**\n**It was worth it if** …",
  "note": "If it gets longer than a page, something in it belongs to “left out for now”."
 },
 {
  "id": "next",
  "group": "In every project",
  "title": "Where the project stands",
  "file": "NOW.md",
  "when": "One page, at the top of the project. Written anew at the end of every chat; the next one reads it first.",
  "why": [
   "notes-for-next",
   "now-history",
   "list-finished"
  ],
  "text": "# {name}: now\n\n<date>, commit <the last one>\n\n**What is true today**\n- What works, from the first press to the last result:\n- The look: docs/design/type.md\n\n**Jobs**\n1. …   to do      (done when …)\n2. …   taken by the laptop, branch …\n3. …   done       (the check that shows it, its commit)\n\n**Ruled out. Don't bring it back**\n- …   \"<your words>\"\n\n**Exactly**\n- start: …   port: …   test: …\n- must not be touched: …\n\n**Waits for me**\n- …   I would …",
  "note": "Under a page, and overwritten, never added to: git keeps the old ones. The list of what is done is what stops two chats from doing the same thing."
 },
 {
  "id": "decisions",
  "group": "In every project",
  "title": "What was decided",
  "file": "docs/decisions/0001-in-a-few-words.md",
  "when": "One small file for each decision, numbered. So that nobody decides it again in three weeks, or undoes it by accident.",
  "why": [
   "names-carry"
  ],
  "text": "# <what we decided, in one line>\n\n2026-12-26\n\nWhy: …\nNot taken: … because …\nWe would change it if …",
  "note": "The name of the file says the decision, so it is found without being opened. When one replaces another, say so at the top of the old one."
 },
 {
  "id": "turned-down",
  "group": "In every project",
  "title": "What I turned down",
  "file": "docs/turned-down.md",
  "when": "The list nobody keeps, and the one that saves the most time in design.",
  "why": [
   "words-kept"
  ],
  "text": "# Turned down. Never propose again unless asked\n\n- 2026-12-26  <what it was>. \"<your words, exactly>\"\n\n# Liked\n- 2026-12-26  <what it was>. \"<your words, exactly>\"\n\n# Where two of my wishes pull against each other\n- not busy, but not bare",
  "note": "Your exact words, with the date. A summary loses the part that matters."
 },
 {
  "id": "map-t",
  "group": "Design",
  "title": "Every screen and case",
  "file": "docs/design/map.md",
  "when": "Before building the pages, and again when the app has grown.",
  "why": [
   "moments"
  ],
  "text": "# {name}: every page, every moment\n\nWhat must show, not how it looks. The smallest case first.\n\n## Rounds                 (what somebody comes here to find out; what they do next)\n| | Moment | What must show | What can be pressed | Built |\n|---|---|---|---|---|\n| R1 | nothing yet | | | |\n| R2 | the first one, its first second | | | |\n| R3 | one | | | |\n| R4 | the usual amount | | | |\n| R5 | a hundred, and the longest name | | | |\n| R6 | running | | | |\n| R7 | stopped half-way | | | |\n| R8 | failed, and why | | | |\n| R9 | finished while I look | | | |\n| R10 | finished while I was away | | | |\n| R11 | no network, app not answering | | | |\n| R12 | changed in another window | | | |\n\n## Rules for every page\n1. The title is the name of the page. News stands in the rows.\n2. One sentence under it at most, and only if somebody would do something wrong without it.\n3. One number once on a screen.\n4. Nothing moves by itself.\n5. What a press takes away comes back with Undo. What can't come back asks first, says what will be lost, and its buttons say what they do.\n6. Every list has a plan for fifty and for a thousand: it scrolls, folds or can be searched. Nothing is pushed off the page.\n7. What somebody typed is never lost without a question.",
  "note": "Then draw and build from the numbers: “show me R7”."
 },
 {
  "id": "type-t",
  "group": "Design",
  "title": "The look, on one page",
  "file": "docs/design/type.md",
  "when": "The moment you said “this is it”.",
  "why": [
   "freeze"
  ],
  "text": "# The look of {name}\n\nIn five lines what kind of design it is:\n\n| | dark | light |\n|---|---|---|\n| page, box, control | | |\n| text, quiet text, line | | |\n| the one colour for what to press next | | |\n\nText: title .. / .., text .. / .., small .. / ..      weights: .. and ..\nRows .. high, corners .., spacing in steps of ..\n\n| Page | Modelled on (picture) |\n|---|---|\n\nFrozen on …. It changes only when the owner asks. A check guards it: …",
  "note": "Fill it by reading the numbers from the sample, not from memory."
 },
 {
  "id": "release-t",
  "group": "Checking",
  "title": "Before a version goes out",
  "file": "docs/release.md",
  "when": "Every time. It takes less than explaining a fault to everybody who has it.",
  "why": [
   "who-is-affected",
   "whole-way"
  ],
  "text": "# Before {name} goes out\n\n- [ ] every test passes, none skipped without a reason\n- [ ] the whole way once by hand, in the packaged app: first press to last result\n- [ ] every new feature carried through to the last result, not only its own page\n- [ ] opened a file made with the version before\n- [ ] updated from the version people have, and gone back\n- [ ] numbers people act on worked out a second time by separate code\n- [ ] nothing in it that isn't ours to give: names, keys, real data\n- [ ] notes in plain words; if a fault touched results: who is affected, what to do\n- [ ] the owner said yes\n- [ ] afterwards: downloaded it like a stranger, and it runs\n\nNot checked this time: …",
  "note": "“Not checked this time” is the most useful line. Never leave it out."
 },
 {
  "id": "blind-t",
  "group": "Checking",
  "title": "A fair test between two ways",
  "file": "docs/test-plan.md",
  "when": "Before you believe that something helps.",
  "why": [
   "own-tests"
  ],
  "text": "# Does … beat …?      (written before it ran)\n\n**Ways.** A: …   B: …   and the plainest way there is:\n**The same for all.** model, material, time, no help by hand\n**Cases.** … different ones\n**Who judges, without knowing which is which.** the owner; …\n**Counted.** time, tokens, faults\n**It wins if** …            **otherwise we** …\n**What this can't show.** …",
  "note": "Write “it wins if” before you see anything. After that you will find reasons for what you hoped."
 },
 {
  "id": "night-t",
  "group": "Long work",
  "title": "A job for the night",
  "file": "docs/night.md",
  "when": "Before you leave it alone for hours.",
  "why": [
   "done-when"
  ],
  "text": "# Tonight\n\n**Goal.** What is there in the morning:\n**Done when.** Something it can check itself:\n**Order.** 1. …   2. …   3. …      (the most useful first; stopping after any of them leaves something whole)\n**May.** …\n**Must not.** publish, send, delete for good, touch real data, …\n**When stuck.** Take the safe way, write it down, go on. After two failed tries at the same thing, leave it.\n**Pace.** At most two agents at once, so that the usage limit lasts. An hourly timer that goes on with the work if a limit stopped it.\n**Writes to.** NOW.md, one line a step, with the check that shows it\n**In the morning.** One page: what I can open, what didn't work, what I decide",
  "note": "Order it so that stopping half-way still leaves something useful."
 }
];
