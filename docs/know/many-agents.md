# How many agents to use
One for a question, two or three to compare. Use more only if you can say why.

- Every agent uses the same limit as your chat. One uses about four times as much as a chat, several together about fifteen times. For a simple question, use one.
- Use two or three if they’re really looking at different things, like three versions of a design. More than ten only makes sense for research with ten separate parts.
- Overnight, use two. arjunkai once lost nine hours because many ran at once and the limit was reached at 1:20.
- A lock keeps it under control: `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` in the settings (know/locks.md). Four is a sensible maximum.

Common mistake: Sending more because it feels faster. For building, it isn’t.

Rests on: `agent-cost`, `night-lost`, `no-hovering`
