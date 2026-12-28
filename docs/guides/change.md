# Change or add something
For an app that already works. Small things go straight in; anything you can’t say in one sentence gets a short plan first.

### 1. Say what should be different
The result, not the way there. Takes: 2 minutes.

Say what you want to be able to do, and why. Add a picture of now, and of what you would like.
- **The person:** One change at a time. What must stay as it is belongs in it too.
- **Go on when:** Claude can say it back in one sentence and it is what you meant.
- **Prompts:** Change this (`change`)
- **Rests on:** `ask-first`

### 2. Small or big?
Straight in, or a plan first. Takes: 1 minute.

If the change fits in one sentence, let it be done. If it touches several places, or you aren’t sure what you want, ask for a plan of ten lines and read it.
- **The AI:** Reads the parts it touches, then writes the plan: what changes, what doesn’t, how you will see that it works.
- **Go on when:** the plan says how you will check it.
- **Prompts:** Make a plan I can read (`plan`)
- **Rests on:** `plan-first`

### 3. See it first (needs the person)
If it shows on the screen. Takes: 10 to 30 minutes.

For anything you can see: a sketch you can press, beside how it is now, before the app is touched.
- **The person:** Pick, or say what is off.
- **Go on when:** you say yes to the sketch.
- **Prompts:** Show me three better versions (`options`)
- **Rests on:** `parallel`

### 4. Build it
With a test that goes the whole way.

Then the change itself, as small as it can be, with a test that would fail without it.
- **Comes out:** One change that does one thing
- **Go on when:** the test fails without the change and passes with it.
- **Prompts:** Build one thing, to its end (`slice`)
- **Rests on:** `tests-first`

Learned since: Have the AI build and test in a separate folder, and tell you before it replaces the copy you have open. A test build removed files from the page arjunkai had open, and a swap showed them “the app isn't answering”. The open copy then got its own build folder. (Idea Tryouts, 27 December 2026)

### 5. What else does it change?
Everything that comes after it.

Go through what comes after it: other pages that show the same number, saved files, the last result.
- **The AI:** Lists every place that reads what was changed, and tries each.
- **Go on when:** the list is empty.
- **Prompts:** What else does this change? (`touches`)
- **Rests on:** `whole-way`, `elsewhere`

### 6. Write one line down
Only if it would bite again.

If something surprised you, one line goes into the notes. If a check can enforce it, a check is better than a line.
- **Comes out:** At most one line in `CLAUDE.md`
- **Go on when:** the notes got no longer than they had to.
- **Prompts:** Should we write this down? (`lesson`)
- **Rests on:** `short-notes`, `enforce`

The prompts are in ../prompts/<id>.md.
