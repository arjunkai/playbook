# How to brief an agent
Imagine a good coworker who just walked in. Claude writes the instructions for its agents itself, and does it better when you ask for these five things. Without them, agents did the same work twice or missed things.

- **The goal**, and what it’s for.
- **What’s already known**, and what’s been ruled out.
- **Where to look, and what it may change.** “Only read” is a good default.
- **What to send back**: how long, in what form, and what counts as proof.
- **When to stop**: after a set time, or when nothing new turns up.

Prompts: Send one agent (`brief`)

Common mistake: Telling it what you think the answer is. It will probably come back with exactly that.

Rests on: `agent-brief`
