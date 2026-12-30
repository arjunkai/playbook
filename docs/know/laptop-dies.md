# If your computer breaks
Keep two copies: one of the app, and one of the data in it.

- **The app.** Git remembers every version, and Claude does it for you. The switch in the first prompt below also keeps a copy online. **Turn it on** if this is your only computer.
- **The data.** Git doesn’t keep what people typed in. Ask Claude where it’s stored. A simple web page keeps it in one browser. Clearing that browser deletes it, and Safari may do that by itself after a week without a visit.
- At home, make a copy every day on another disk or in a cloud folder. Online, some hosts delete the app’s files at every update, so ask first.
- Once a month, restore a copy into a practice version.

Prompts: Save every version of my app (`keep-versions`), Back up my data every day (`data-copy-p`)

Common mistake: Having a backup nobody ever restored. And using `/rewind` as one: it only covers what Claude just did.

When it can be skipped: You could redo it all in ten minutes.

Rests on: `cant-undo`, `own-undo`, `keys-private`
