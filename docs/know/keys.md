# Keep your keys safe
A key is a password for a service. Anyone who has it can spend your money. Of the public versions saved with Claude Code, 3.2 in 100 had a key in them, twice as many as usual.

- Keys go in a file called `.env`. You type them in yourself, and Git leaves that file out.
- Anyone can read what a web page receives, so never put a key in there.
- If one gets out, make a new one at the service first and delete the old one. Taking it out of the files isn’t enough.

Prompts: Look for passwords and keys (`find-keys`)

Common mistake: Pasting a key into the chat “just this once”.

When it can be skipped: Your app doesn’t need a key.

Rests on: `keys-leak`, `keys-private`
