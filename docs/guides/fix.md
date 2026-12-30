# Fix something broken
Find out why it broke before you change anything. Then look for the same mistake in other places.

### 1. Make it happen again
The steps, and what you saw. Takes: 10 minutes.

Before you fix a bug, find the steps that make it happen every time.
- **The person:** Tell Claude what you did, what you expected and what happened instead. A screenshot helps the most.
- **The AI:** Follows the same steps and shows you that it sees the same problem.
- **Move on when:** you can make it happen whenever you want.
- **Prompts:** Something is broken (`bug`), It’s slow (`slow`)
- **Rests on:** `reproduce`

### 2. Find the cause
Ask why it happens.

Ask for the cause in plain words, and for proof. If you fix a bug without knowing the cause, it often comes back.
- **Move on when:** Claude can explain why it happens and predict another case where it will.
- **Prompts:** Find the real cause (`cause`), We’re stuck, start over (`unstick`)

### 3. Write a test that fails
Before you fix anything.

Write a test that shows the bug. It should fail right now.
- **Move on when:** it fails because of this bug.
- **Rests on:** `tests-first`

### 4. Fix it
Only the cause.

Make the smallest change that fixes the cause. Leave any cleanup for later.
- **Move on when:** the new test passes, and so do all the others.

### 5. Look for it in other places
It’s probably there more than once.

If a mistake was made once, it was probably made somewhere else too. Search the rest of the app for it.
- **Move on when:** the others are fixed or on a list.
- **Prompts:** Look for the same mistake in other places (`family`)
- **Rests on:** `siblings`

### 6. Tell the people affected
If other people use it.

If the bug could have changed someone’s results or lost their work, tell them plainly and say what to do about it.
- **You get:** Two lines in the release notes
- **Move on when:** someone affected would know it from reading them.
- **Prompts:** Get a new version ready (`release`)
- **Rests on:** `who-is-affected`

The prompts are in ../prompts/<id>.md.
