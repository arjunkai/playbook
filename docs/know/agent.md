# What an agent is
A second Claude that your chat sends off to do one job. Your chat can start other Claudes. Each one gets a task, works on its own with no memory of your chat, and comes back with a report. Claude Code calls them subagents. There’s nothing to set up. Just say “send an agent to …”.

You (ask) -> Your chat (splits it up) -> Agent (does one task) + Agent (does one task) -> Your chat (sums it up) -> You (decide)

- It gets the task and your project notes. **It doesn’t know what you said in the chat**, so anything important has to be in its task.
- Only the report comes back. The hundred files it read stay out of your chat, so your chat stays short. That’s half the point.
- Two of the built-in ones, Explore and Plan, can only read. The general one can also change files.
- They work in the background, so you can keep typing.
- A **team** is several agents that write to each other. It’s experimental, off by default, and expensive. A **workflow** is a small program that sends out dozens in a fixed order, for jobs like going through 500 files.

Common mistake: Assuming it knows what you know.

Rests on: `agent-sees`, `many-read`
