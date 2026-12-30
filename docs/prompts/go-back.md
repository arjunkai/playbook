### Go back to a version that worked (`go-back`)
**When:** It worked before, and now it doesn't. People also say: git undo revert restore old version broke since yesterday rollback.

```text
In {name} this worked before and doesn't now: {what:what}. It last worked {when:about when}.

First save the current version, so that nothing from today gets lost. Then show me the versions since then, the newest first, in plain words: when, and what changed.

Find the one that broke it. Try older versions in a copy beside the app, not in the app itself. Tell me which change it was, and why it did that.

Then give me two ways: take back only that change and keep everything since, or go back to the whole old version. Say what I would lose with each, and wait for my answer. Either way, everything I typed into the app has to stay.
```

For something Claude did a minute ago, `/rewind` is faster. It can’t bring back what a command deleted or what you changed by hand.
