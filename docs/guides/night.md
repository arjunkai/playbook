# Let Claude work alone
For overnight, or while you’re out. It works well when the task and its limits are written down, and only one agent changes the files.

### 1. Write down the task
The goal, the limits, and when it’s done. Takes: 10 minutes.

Write down the goal, how Claude can tell it’s done, what it must not touch, and what to do if it gets stuck: pick the safe option, write it down and keep going.
- **Move on when:** someone else could read it and tell whether the work is finished.
- **Prompts:** Work on this while I'm away (`night-job`)
- **Rests on:** `done-when`

### 2. Two agents at most
And only one changes files.

Agents can read, search and check at the same time, but run two at most. More than that can use up your limit within an hour. Only one of them should change files.
- **Move on when:** no two agents change the same files.
- **Prompts:** Split this between agents (`split`)
- **Rests on:** `many-read`, `one-writer`, `two-on-one`, `night-lost`

### 3. Work on a copy
Nothing goes public while you sleep.

Have it work on a branch or a copy. Nothing gets sent, published or permanently deleted while you’re asleep.
- **Move on when:** the worst that can happen is that you throw the copy away.
- **Rests on:** `branches`

### 4. Let it check its own work
And restart itself if it stops.

After every step it runs tests or takes screenshots, and adds a line to `NOW.md`. An hourly timer starts it again if a usage limit or an error stopped it.
- **Move on when:** the notes always say how far it has gotten.
- **Prompts:** Where are we? (`progress`)
- **Rests on:** `done-when`, `context-rot`, `night-lost`

### 5. A page for the morning
What got done, and what you need to decide.

One short page: what works now and where to look, what didn’t work, and what you need to decide, with a suggestion for each.
- **Move on when:** you know where things stand in two minutes.
- **Prompts:** Write me a morning summary (`morning`)

The prompts are in ../prompts/<id>.md.
