# Pick up where you left off
For a new chat, another computer, or you in two weeks. One short page in the project works better than a long chat nobody will read again.

### 1. Stop at a good point
Saved, with all tests passing.

Stop when something works, even if it’s less than you planned. A half-finished change is hard to pick up again.
- **Move on when:** it runs and it’s saved.
- **Rests on:** `fresh-session`

### 2. Write one page
Where things stand and what’s next.

Where it stands, the next three things to do, what you tried that didn’t work, what not to touch, and anything you said that matters, in your own words.
- **You get:** `NOW.md`, rewritten each time so it stays short
- **Move on when:** it’s less than a page.
- **Prompts:** Get ready for a new chat (`handover`)
- **Rests on:** `notes-for-next`, `now-history`

### 3. Split the work
If you use two computers.

Each computer or chat gets its own branch and its own part of the app. A shared list says who’s doing what.
- **Move on when:** no two chats change the same files.
- **Prompts:** Two computers, one app (`who-has-what`)
- **Rests on:** `one-writer`, `list-finished`

### 4. Test the page in a new chat
Give it nothing else.

Have a new chat read the page and say what it would do first. If it gets that wrong, fix the page.
- **Move on when:** it starts with the right thing.
- **Prompts:** Pick up where we stopped (`pick-up`)
- **Rests on:** `fresh-session`

The prompts are in ../prompts/<id>.md.
