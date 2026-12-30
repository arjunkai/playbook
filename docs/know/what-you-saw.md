# Say what you saw, not why it happened
If you guess the reason, Claude often goes along with it. When people gave the wrong reason for a bug, the best model objected 86 times out of 100, and the one below it 46. The rest of the time it went along.

- Say what you clicked, what happened and what you expected. Ask for the reason instead of naming one.
- One sentence helps more than any other: **“Check what I just said against the project before you act.”** With it, at least 96 of 100 wrong reasons were caught.
- When it says “done”, ask for proof: a screenshot, or the command and its output.
- Read its report to the end. That’s often where it mentions what it didn’t get done.

Prompts: Something is broken (`bug`)

Common mistake: Stating a guess as a fact.

Rests on: `wrong-reason`, `reports-hide`
