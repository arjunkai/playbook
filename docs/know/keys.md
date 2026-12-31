# Keep your keys safe
A key is a password for a service. Anyone who has it can spend your money. Of the public versions saved with Claude Code, 3.2 in 100 had a key in them, twice as many as usual.

- Keys go in a file called `.env`. You type them in yourself, and Git leaves that file out.
- Anyone can read what a web page receives, so never put a key in there.
- If one gets out, make a new one at the service first and delete the old one. Taking it out of the files isn’t enough.

Prompts: Look for passwords and keys (`find-keys`)

Common mistake: Pasting a key into the chat “just this once”.

When it can be skipped: Your app doesn’t need a key.

Rests on: `keys-leak`, `keys-private`

Added later: For an API key use a text field with -webkit-text-security: disc, spellcheck="false" and your own show button, never type=password: the browser offers to save it. Edge asked “Save your password?” to put a key into the Microsoft account. Without spellcheck="false" some browsers send what is typed to an online spell checker. In a test Claude used type=password 5 of 5 times until it was told not to. (Idea Tryouts, 31 December 2026)
