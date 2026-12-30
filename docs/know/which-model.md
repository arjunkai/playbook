# Which model to use
The cheaper one is good enough more often than you’d think.

| When | Use | What the tests showed |
|---|---|---|
| Every day, on a small plan or near your limit | Sonnet | As good at building web apps as Opus: 83 against 80 out of 100, and 49 against 40 with ten requests in a row, for a little over half the price. |
| You have plenty of limit left, or the job isn’t clear | Opus, with thinking on **medium** (the default) | Anthropic recommends it for hard, open-ended jobs. The highest thinking level scored 82 instead of 80 and cost at least two and a half times as much. |
| You can only show the bug in a picture | The older Opus: `/model claude-opus-5-5` | It fixed 70 of 100. Today’s Opus fixed 62, Sonnet 50. |
| It failed twice | First give it a way to check its own work. Then try more thinking, then Fable | Fable costs about 40% more than Opus. |
| Agents that only look things up | “Use Haiku for this” | The manual recommends it. Otherwise agents use the same model as your chat. |

- In the Claude app, you pick the model at the right end of the box you type in. In a terminal: `/model sonnet`, `/effort high`.
- A difference of less than four points is luck, so don’t worry about it.
- In a terminal, your choice also applies to every new chat. Press `s` in the list to change only this one.

Common mistake: Setting everything to “max”. It uses up your limit two to three times as fast and wasn’t any better.

Rests on: `models-now`, `picture-faults`
