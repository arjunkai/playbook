# Keep keys where nobody finds them
A key is a password for a service. Whoever has it spends your money. Among public versions saved with Claude Code, 3.2 in 100 held a key: twice as many as usual.

- Keys go into a file called `.env`. You type them in there yourself, and Git leaves that file out.
- Whatever a web page receives, everybody can read. No key ever goes in there.
- One got out? First make a new one at the service and delete the old one. Taking it out of the files isn't enough.

Prompts: Find keys that shouldn't be there (`find-keys`)

The usual mistake: Pasting a key into the chat “just this once”.

When it can be skipped: Your app needs no key.

Rests on: `keys-leak`, `keys-private`
