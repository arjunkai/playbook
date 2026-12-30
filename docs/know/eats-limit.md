# Keep chats short
Claude rereads the whole chat at every step. A long chat costs more, and Claude misses more in it. It noticed a clearly dangerous step 99.7 times out of 100 in a short chat, and 69 times in a very long one.

- Use one chat for one job. In the Claude app: **+ New**. In a terminal: `/clear`, and `/resume` brings the old one back.
- Continuing tomorrow? Pick up where you left off (guides/hand.md) shows how to do it without losing anything.
- If you’ve been away for more than an hour, your next message makes Claude process the whole chat again, and that counts against your limit. Starting a new one is cheaper.
- To see what used the most: the ring under the text box in the app, or `/usage` in a terminal.
- **If you hit the limit,** it tells you when it’s back. In a terminal, leave the chat open and it continues by itself. If it happens twice in one week, use Sonnet for everyday things.

Prompts: Get ready for a new chat (`handover`)

Common mistake: Asking “one quick thing” in yesterday’s long chat.

Rests on: `context-rot`, `long-talks`, `models-now`
