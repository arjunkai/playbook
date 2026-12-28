# Let it work on its own
Overnight or while you are out. It works when the job, the limits and “done” are written down, and when one place has one writer.

### 1. Write the job down
Goal, done when, limits, when stuck. Takes: 10 minutes.

The goal, how it can see for itself that it is done, what it must not touch, and what to do when it is stuck: choose the safe way, write it down, go on.
- **Go on when:** somebody else could judge from it whether it is finished.
- **Prompts:** Work on this while I'm away (`night-job`)
- **Rests on:** `done-when`

### 2. Two agents at most
Only one of them writes.

Several agents may read, search and check, but at most two at a time: more of them empty the usage limit within the hour. Only one writes in the same place.
- **Go on when:** no two write the same files.
- **Prompts:** Split this between agents (`split`)
- **Rests on:** `many-read`, `one-writer`, `two-on-one`, `night-lost`

### 3. Work on a copy
Nothing goes out while you sleep.

Work goes on a branch or a copy. Nothing is sent out, published or deleted for good while you sleep.
- **Go on when:** the worst that can happen is that you throw it away.
- **Rests on:** `branches`

### 4. Let it check itself
And start itself again.

Tests, pictures, counts: something outside its own opinion after every step, and one line in `NOW.md`. An hourly timer goes on with the work when a usage limit or an error has stopped it.
- **Go on when:** the notes say where it is at any time.
- **Prompts:** Where are we? (`progress`)
- **Rests on:** `done-when`, `context-rot`, `night-lost`

### 5. The morning page
What is done, what is yours to decide.

One short page: what works now and where to look, what didn’t, what you have to decide, with a recommendation for each.
- **Go on when:** you know in two minutes where things stand.
- **Prompts:** The morning page (`morning`)

The prompts are in ../prompts/<id>.md.
