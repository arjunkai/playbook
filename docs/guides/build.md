# Build a new app
From an idea to something you use every day, and others can too. The first six steps take about two days and decide nearly everything.

### 1. Describe your app (needs the person)
What it is, for whom, and when to stop. Takes: 15 minutes.

Before any code: one page that says what the app is, who opens it and when, the one job it must do well, and how many days it is worth to you. Also the date on which somebody looks at it and says stop or go.
- **The person:** Answer questions, by voice if you like. “I don’t know” is a good answer.
- **The AI:** Asks everything in one short list, each with the answer it thinks likely. Then writes the page and reads it back.
- **Comes out:** `docs/one-page.md`, under a page.
- **Go on when:** you could read it to a friend and they would know in a minute what it is for.
- **Prompts:** Ask me until it is clear (`interview`)
- **Rests on:** `ask-first`, `plan-first`, `own-world`

Learned since: Found a free .com? Search the web for that name too, because a free address is not a free name. One name was free everywhere, yet a web search found an app with nearly the same name that did nearly the same job. (one of arjunkai’s apps, 27 December 2026)

### 2. Test the risky part first
Roughly, then thrown away. Takes: an evening.

Most ideas have one part that could make the whole thing pointless. Can an AI really find good ideas? Is the plant list right if you go away for a week? Try exactly that part first, as roughly as you like, before anything is made pretty. Then throw the try away. If nothing about your app is risky, skip this step.
- **The person:** Judge the result as if you had paid for it.
- **The AI:** Says what the risky part is, and builds only what tests it. Then a new chat that built nothing says stop or go, with its reasons; you decide.
- **Comes out:** An answer, in five lines, in `docs/decisions`
- **Go on when:** you have seen it work on the real thing, or you stopped.
- **Prompts:** Test the risky part first (`hardest`)
- **Rests on:** `hard-first`, `guess-test`, `stop-rule`

### 3. Look at real apps (needs the person)
In use, not their adverts. Takes: 35 minutes for Claude, 15 for you.

Open about ten to thirty real products that do the same kind of job, live, at your own window size. You only have to point: like this, not like that.
- **The person:** Look, and point at one. You don’t need to say why.
- **The AI:** Opens them without signing in, photographs them, measures text, rows, greys and spacing, and shows you the best side by side.
- **Comes out:** `docs/design/refs/`, and one line each: what to take, what not to copy, what only yours has.
- **Go on when:** there is one where you said “like this”.
- **Watch out:** No app-store pictures and no selling pages: they show nothing of how it is to use.
- **Prompts:** Show me real apps that do this (`look-real`)
- **Rests on:** `examples-help`, `kind-first`, `point`, `refs-test`, `direction-person`

### 4. Write the real texts (needs the person)
Word for word, nothing invented. Takes: 30 minutes.

Write down exactly what stands on the main pages: real names, real numbers, real sentences, also the odd ones. A sample is only worth judging with the real thing in it: a page can look good with invented names and fall apart with yours.
- **The person:** Say which pages your app will have; three are enough to begin with: the list, one thing opened, adding a new one. Give it your own data, or check what Claude drafts: would this really stand there?
- **The AI:** Writes the content page by page, with the empty, the shortest and the longest case.
- **Comes out:** `docs/design/content.md`
- **Go on when:** nothing in it says “example”.
- **Prompts:** Write the real texts (`content`)
- **Rests on:** `content-test`

### 5. Make three samples (needs the person)
Made apart, you pick one. Takes: 6 to 20 minutes each, at the same time.

Three whole samples of the main pages, each from a new chat that doesn’t know the others. They open in the browser and the buttons work. You see them side by side, without knowing how each was made.
- **The person:** Do the same small job in each. Point at the best one, or say “none”.
- **The AI:** Three new chats get the same texts, also the case with nothing in it yet.
- **Comes out:** `docs/design/samples/`, and your words, written down as you said them.
- **Go on when:** you pointed at one.
- **Watch out:** If the whole kind of design is wrong for you (“bulky”, “like AI”) and you say so for the second time, stop mending: go back and point at another real app.
- **Prompts:** Make me three samples (`three`)
- **Rests on:** `parallel`, `taste`, `two-strikes`, `p-vs-refs`, `pick-own`, `same-look`, `judges-wrong`

### 6. Build one part that works (needs the person)
You use it on two days. Takes: a day for Claude, two times 15 minutes for you.

The picked sample, with one way through it that really works from the first press to the result. Use it for a real job today and again tomorrow. Only then say yes.
- **The person:** Do your real work with it. Note what annoys you the moment it does.
- **The AI:** Builds that one way, nothing beside it.
- **Comes out:** One working way through, and your yes.
- **Go on when:** you used it on two days and it is still the one.
- **Watch out:** First praise isn’t a yes. Taste after a day is worth more than taste at first sight.
- **Prompts:** Build one thing, to its end (`slice`)
- **Rests on:** `early-working`, `first-sight`, `use-it`

### 7. Write the look down
So that it stays the same. Takes: 15 minutes.

Now set what you said yes to: text sizes, greys, spacing, corners, the parts. From here on nothing is drawn that isn’t on that page. Wishes go on a list for one later date.
- **The AI:** Reads the numbers from the working piece, writes the page, draws every part in every state, and makes a check that refuses anything else.
- **Comes out:** `docs/design/type.md`, one file with all sizes and colours, one page with every button and box
- **Go on when:** the check passes on everything there is.
- **Prompts:** Write down the look I picked (`type`), One page with every button and box (`parts`)
- **Rests on:** `freeze`, `enforce`

### 8. List every screen
Also the empty and the broken one. Takes: an hour.

List every page and every state it can be in. Faults live in the moments nobody drew: the first minute, one thing, a stop half-way, no answer.
- **The person:** Read the list and add what you know from real life.
- **The AI:** Goes through every page and writes one line for each moment: what must show, what can be pressed.
- **Comes out:** `docs/design/map.md`, one line each, numbered
- **Go on when:** you can’t think of a moment that isn’t on it.
- **Prompts:** List every screen (`map`)
- **Rests on:** `moments`

### 9. Build the rest
One thing at a time, to its end. Takes: a few hours each.

Not page by page. One whole job your app does, from the first press to what comes out at the end; then the next. Each is something you can use.
- **The person:** Use each one the moment it works.
- **The AI:** Builds it, with a test that goes the whole way to the last result, and saves it.
- **Comes out:** Something that works, every time
- **Go on when:** the test goes to the end, and you have done it once by hand.
- **Watch out:** A new feature isn’t done when its own page works. It is done when everything after it still comes out right.
- **Prompts:** Build one thing, to its end (`slice`), What else does this change? (`touches`)
- **Rests on:** `whole-way`, `tests-first`, `done-when`

### 10. Let a new chat test it
One that knows nothing, then a second. Takes: an hour.

A new chat that knows nothing about the app uses it like a new person, to the end. Then another one reads that report and tries only what the first did not.
- **The AI:** Two new chats, one after the other. They report; they don’t mend.
- **Comes out:** What breaks, worst first, each with how to see it
- **Go on when:** nothing serious is left.
- **Prompts:** Use it like a real person (`fresh-eyes`), A second look: only what nobody tried (`second-look`), Sort what was found (`sort-findings`)
- **Rests on:** `second-look`, `fresh-review`, `ai-testers`

### 11. Watch three people use it (needs the person)
20 minutes each, you stay silent. Takes: an afternoon.

AI finds what is broken. Only people show what confuses people. Three who have never seen it, one real task each, thinking aloud. Mend, then three more.
- **The person:** Sit beside them and say nothing. It is hard.
- **The AI:** Writes the task and the note sheet, and sorts what you wrote down.
- **Comes out:** Where each of them hesitated
- **Go on when:** the last three finished without help.
- **Prompts:** Help me watch three people use it (`newcomers`), Try it as somebody new (`new-person`)
- **Rests on:** `five-users`, `ai-testers`

### 12. Give it to others (needs the person)
An address, then new versions. Takes: an hour.

The first time it needs an address and six short questions answered: Get it to others, and onto a phone (know/onto-phones.md). Every later version goes the whole way once more, from the outside.
- **The person:** Say yes. Nothing goes out without it.
- **The AI:** Leads you to the address. For a new version: tries it from the one people have now, and writes what changed and who is affected.
- **Comes out:** An address people can open, or a new version and a note they understand
- **Go on when:** somebody else did the main job with it on their own phone or computer.
- **Prompts:** Put it online for a few people (`go-online`), Get a new version ready (`release`)
- **Rests on:** `who-is-affected`, `whole-way`

The prompts are in ../prompts/<id>.md.
