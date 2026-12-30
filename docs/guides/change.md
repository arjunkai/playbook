# Change or add something
For an app that already works. Small changes can go straight in. If you can’t describe the change in one sentence, make a short plan first.

### 1. Say what should change
And why you want it. Takes: 2 minutes.

Say what you want to be able to do, and why. Add a screenshot of how it looks now and a picture of what you’d like.
- **The person:** Ask for one change at a time, and mention anything that has to stay the same.
- **Move on when:** Claude can repeat it in one sentence and gets it right.
- **Prompts:** Change something (`change`)
- **Rests on:** `ask-first`

### 2. Small or big?
Big changes get a plan first. Takes: 1 minute.

If the change fits in one sentence, just ask for it. If it affects several places, or you aren’t sure what you want, ask for a ten-line plan and read it.
- **The AI:** Reads the code it would touch, then writes the plan: what changes, what stays the same, and how you can tell it works.
- **Move on when:** the plan says how you’ll check it.
- **Prompts:** Make a short plan first (`plan`)
- **Rests on:** `plan-first`

### 3. Preview it (needs the person)
For anything you can see. Takes: 10 to 30 minutes.

If the change shows on the screen, ask for a preview you can click, next to how it looks now, before Claude touches the app.
- **The person:** Say yes, or say what’s wrong with it.
- **Move on when:** you’ve said yes to the preview.
- **Prompts:** Show me three better versions (`options`)
- **Rests on:** `parallel`

### 4. Build it
With a test for it.

Now make the change, as small as possible, with a test that would fail without it.
- **You get:** One small change
- **Move on when:** the test fails without the change and passes with it.
- **Prompts:** Build one complete feature (`slice`)
- **Rests on:** `tests-first`

Added later: Have the AI build and test in a separate folder, and tell you before it replaces the copy you have open. A test build removed files from the page arjunkai had open, and a swap showed them “the app isn't answering”. The open copy then got its own build folder. (Idea Tryouts, 27 December 2026)

### 5. What else does it affect?
Check everything that uses it.

Check everything that depends on what you changed: other pages that show the same number, saved files, and the final result.
- **The AI:** Lists every place that uses it, and tries each one.
- **Move on when:** everything on the list has been tried.
- **Prompts:** What else does this affect? (`touches`)
- **Rests on:** `whole-way`, `elsewhere`

### 6. Write down one lesson
Only if it could happen again.

If something surprised you, add a line to the project notes. If an automatic test can catch it, add the test instead.
- **You get:** At most one new line in `CLAUDE.md`
- **Move on when:** the notes are still short.
- **Prompts:** Should we write this down? (`lesson`)
- **Rests on:** `short-notes`, `enforce`

The prompts are in ../prompts/<id>.md.
