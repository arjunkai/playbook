# Fix something that is broken
Find the cause before touching anything. Then look for the same mistake in other places.

### 1. Make it happen again
The steps, and what you saw. Takes: 10 minutes.

Nothing is mended before it can be made to happen on purpose.
- **The person:** What you did, what you expected, what came instead. A picture says most of it.
- **The AI:** Does the same steps and shows that it sees the same thing.
- **Go on when:** it happens every time, on purpose.
- **Prompts:** This is broken (`bug`), It feels slow (`slow`)
- **Rests on:** `reproduce`

### 2. Find the cause
Not the place where it shows.

Ask for the cause in plain words, and for the proof. A mend without a cause comes back.
- **Go on when:** it can say why it happens, and predict one other case.
- **Prompts:** Find the real cause (`cause`), We are stuck, start fresh (`unstick`)

### 3. A test that fails
Before the mend.

First the test that shows the fault. It fails now.
- **Go on when:** it fails for the right reason.
- **Rests on:** `tests-first`

### 4. Mend it, small
The cause, nothing else.

The smallest change that removes the cause. No tidying on the way.
- **Go on when:** the test passes, and all the others still do.

### 5. Look for it elsewhere
It may not be alone.

The same mistake is rarely made once. Search for the same pattern in the rest of the app.
- **Go on when:** the others are mended or listed.
- **Prompts:** Look for the same mistake elsewhere (`family`)
- **Rests on:** `siblings`

### 6. Tell whoever was affected
If others use it.

If the fault could have changed somebody’s results or lost their work, say so plainly, with what to do.
- **Comes out:** Two lines in the notes of the version
- **Go on when:** somebody affected would know it from reading them.
- **Prompts:** Get a new version ready (`release`)
- **Rests on:** `who-is-affected`

The prompts are in ../prompts/<id>.md.
