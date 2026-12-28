# What an agent is
A second Claude that your chat sends off for one job. Your chat can start other Claudes. Each gets one task, works on its own with an empty memory, and comes back with a report. Claude Code calls them subagents. You don't have to set anything up: say “send an agent to …”.

You (ask) -> Your chat (hands out) -> Agent (does one task) + Agent (does one task) -> Your chat (puts it together) -> You (decide)

- It gets the task and your project's notes. **It doesn't know what you said in the chat**, so whatever counts has to be in its task.
- Only its report comes back. The hundred files it read stay out of your chat, which stays short. That is half of its use.
- Two of the built-in ones, Explore and Plan, can only read. The general one can also write.
- They work in the background. You can go on typing meanwhile.
- A **team** is several that write to each other: an experiment, off by default, and costly. A **workflow** is a small program that sends out dozens in a fixed order, for jobs such as going through 500 files.

The usual mistake: Thinking it knows what you know.

Rests on: `agent-sees`, `many-read`
