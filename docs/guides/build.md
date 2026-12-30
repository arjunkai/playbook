# Build a new app
From an idea to something you and other people use. The first six steps take about two days, and most of the big decisions happen there.

### 1. Describe your app (needs the person)
One page about what it does and who it’s for. Takes: 15 minutes.

Start with one page and no code. It says what the app is, who will use it and when, the one job it has to do well, and how many days you want to spend on it. Also pick a date when someone will look at it and decide whether to keep going.
- **The person:** Answer Claude’s questions, out loud if that’s easier. “I don’t know” is a fine answer.
- **The AI:** Asks everything in one short list and suggests an answer for each. Then it writes the page and shows it to you.
- **You get:** `docs/one-page.md`, less than a page long
- **Move on when:** a friend could read it and tell you what the app is for.
- **Prompts:** Ask me about my idea (`interview`)
- **Rests on:** `ask-first`, `plan-first`, `own-world`

Added later: Found a free .com? Search the web for that name too, because a free address is not a free name. One name was free everywhere, yet a web search found an app with nearly the same name that did nearly the same job. (one of arjunkai’s apps, 27 December 2026)

### 2. Test the risky part first
Build a rough version and throw it away. Takes: an evening.

Most app ideas depend on one thing that might not work. Can an AI really come up with good ideas? Will a plant-watering app still have the right dates after you’ve been away for a week? Test that part first, as roughly as you like, and throw the test away afterwards. If nothing about your app is risky, skip this step.
- **The person:** Judge the result as if you’d paid for it.
- **The AI:** Tells you what the risky part is and builds only enough to test it. Then a new chat, which didn’t build anything, says whether to keep going and why. You decide.
- **You get:** An answer of about five lines in `docs/decisions`
- **Move on when:** you’ve seen it work with real data, or you’ve decided to stop.
- **Prompts:** Test the risky part first (`hardest`)
- **Rests on:** `hard-first`, `guess-test`, `stop-rule`

### 3. Look at real apps (needs the person)
Open 10 to 30 and point at one you like. Takes: 35 minutes for Claude, 15 for you.

Open 10 to 30 real apps or websites that do a similar job, at the window size you use. All you have to do is say which ones you like.
- **The person:** Look through them and point at one. You don’t have to explain why.
- **The AI:** Opens them without signing in, takes screenshots, measures the text sizes, spacing and grays, and shows you the best ones side by side.
- **You get:** `docs/design/refs/`, with a line for each one: what to borrow, what not to copy, and what only your app has.
- **Move on when:** you’ve said “I want it like this” about one of them.
- **Watch out:** Skip app store pictures and marketing pages. They don’t show what the app is like to use.
- **Prompts:** Show me real apps like this (`look-real`)
- **Rests on:** `examples-help`, `kind-first`, `point`, `refs-test`, `direction-person`

### 4. Write the real text (needs the person)
Use your own names and numbers. Takes: 30 minutes.

Write down exactly what the main pages will say, with real names, real numbers and real sentences. Include the awkward ones. A design can look great with made-up names and fall apart once your own data is in it.
- **The person:** Say which pages the app needs. Three are enough to start: the list, one item opened, and adding a new one. Give Claude your own data, or check what it drafts.
- **The AI:** Writes the text for each page, including what it says when it’s empty and what the shortest and longest entries look like.
- **You get:** `docs/design/content.md`
- **Move on when:** nothing on the pages is a placeholder.
- **Prompts:** Write the real text (`content`)
- **Rests on:** `content-test`

### 5. Make three designs (needs the person)
Then pick one. Takes: 6 to 20 minutes each, at the same time.

Three new chats each design the main pages without seeing the others’ work. The designs open in your browser and the buttons work. You see them side by side without knowing how each one was made.
- **The person:** Do the same small task in all three. Pick the best one, or say “none of them”.
- **The AI:** Gives the three chats the same text, including an empty page with no data in it yet.
- **You get:** `docs/design/samples/`, plus what you said about them in your own words
- **Move on when:** you’ve picked one.
- **Watch out:** If you’ve said twice that the whole style is wrong (“bulky”, “looks like AI”), stop adjusting it. Go back and pick a different real app to start from.
- **Prompts:** Make me three designs (`three`)
- **Rests on:** `parallel`, `taste`, `two-strikes`, `p-vs-refs`, `pick-own`, `same-look`, `judges-wrong`

### 6. Build one part that works (needs the person)
Then use it for two days. Takes: a day for Claude, 15 minutes twice for you.

Take the design you picked and make one thing in it really work, from the first click to the result. Use it for something real today and again tomorrow before you say yes.
- **The person:** Use it for real work. When something annoys you, write it down right away.
- **The AI:** Builds that one part and nothing else.
- **You get:** One part that really works, and your yes
- **Move on when:** you’ve used it on two days and still like it.
- **Watch out:** Liking it right away doesn’t count yet. How you feel after a day of using it matters more.
- **Prompts:** Build one complete feature (`slice`)
- **Rests on:** `early-working`, `first-sight`, `use-it`

### 7. Save the design
Sizes, colors and buttons on one page. Takes: 15 minutes.

Now write down the design you said yes to: text sizes, grays, spacing, corners and buttons. From here on, Claude only uses what’s on that page. Put new design ideas on a list and go through them together later.
- **The AI:** Reads the numbers from the part that works and writes the page. It also makes a page that shows every button and box, and a check that catches anything that doesn’t match.
- **You get:** `docs/design/type.md`, one file with all sizes and colors, and one page with every button and box
- **Move on when:** the check passes for everything built so far.
- **Prompts:** Save the design I picked (`type`), One page with every button and box (`parts`)
- **Rests on:** `freeze`, `enforce`

### 8. List every screen
Include the empty and error screens. Takes: an hour.

List every page and every state it can be in. Bugs hide in the ones nobody designed: the first minute with no data, a list with one item, stopping halfway, no internet.
- **The person:** Read the list and add anything you know from real life.
- **The AI:** Goes through every page and writes a line for each state, with what it shows and what you can click.
- **You get:** `docs/design/map.md`, with a numbered line for each one
- **Move on when:** you can’t think of anything that’s missing.
- **Prompts:** List every screen (`map`)
- **Rests on:** `moments`

### 9. Build the rest
One feature at a time. Takes: a few hours each.

Build one complete feature, from the first click to the final result, then start the next one. That way you always have something you can use.
- **The person:** Use each one as soon as it works.
- **The AI:** Builds it, writes a test that runs all the way to the final result, and saves the version.
- **You get:** One more feature that works
- **Move on when:** the test passes all the way through, and you’ve done it once yourself.
- **Watch out:** A new feature isn’t done when its own page works. Check that everything after it still comes out right.
- **Prompts:** Build one complete feature (`slice`), What else does this affect? (`touches`)
- **Rests on:** `whole-way`, `tests-first`, `done-when`

### 10. Test it in a new chat
Then again in another new chat. Takes: an hour.

Open a new chat that knows nothing about the app and have it use the app like a new user, start to finish. Then another new chat reads that report and tries only what the first one didn’t.
- **The AI:** Runs two new chats, one after the other. They only report problems and don’t fix anything.
- **You get:** A list of problems, worst first, with how to see each one
- **Move on when:** no serious problems are left.
- **Prompts:** Test it like a real user (`fresh-eyes`), Test what the first one missed (`second-look`), Sort the problems (`sort-findings`)
- **Rests on:** `second-look`, `fresh-review`, `ai-testers`

### 11. Watch three people use it (needs the person)
20 minutes each, without helping them. Takes: an afternoon.

Claude can find what’s broken, but it takes real people to show you what’s confusing. Find three who have never seen the app, give each one a real task, and ask them to think out loud. Fix what you saw, then try three more.
- **The person:** Sit next to them and don’t say anything. It’s harder than it sounds.
- **The AI:** Writes the task and a page for your notes, then sorts what you wrote down.
- **You get:** A list of where each person got stuck
- **Move on when:** the last three finished without help.
- **Prompts:** Help me watch three people use it (`newcomers`), Try it as a new user (`new-person`)
- **Rests on:** `five-users`, `ai-testers`

### 12. Share it with others (needs the person)
Put it online and send the link. Takes: an hour.

To share it the first time, you need a link and answers to six short questions. Both are in Share it, and get it on a phone (know/onto-phones.md). Before every new version, test the whole app once more the way a new user would get it.
- **The person:** Say yes. Nothing goes out until you do.
- **The AI:** Walks you through getting a link. For a new version, it tests updating from the version people have now, then writes down what changed and who it affects.
- **You get:** A link people can open, or a new version with a note they understand
- **Move on when:** someone else has used it for real on their own phone or computer.
- **Prompts:** Put it online for a few people (`go-online`), Get a new version ready (`release`)
- **Rests on:** `who-is-affected`, `whole-way`

The prompts are in ../prompts/<id>.md.
