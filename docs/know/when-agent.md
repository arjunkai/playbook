# When to use an agent
Several agents are better at reading than one. For building, one does just as well and costs less.

| The job | Use agents? | What the tests showed |
|---|---|---|
| Searching several places at once | **Yes** | Agents did 81% better on questions that can be split up. |
| Reading a lot to find a little | **Yes**, one | Your chat stays short, and Claude misses less in a short chat. |
| Checking something that’s finished | **Yes**, one that didn't build it | It found more planted mistakes than the builder checking its own work: it scored 28.6 out of 100, and the builder scored 21.7. |
| Making several versions to choose from | **Yes**, one for each | Several complete designs at once turned out better than improving one. |
| Building one thing | No, just one | One did as well as every team and was up to three times cheaper. |
| Two working on the same part | No | Together they did half as well as one alone. |
| Steps that depend on each other | No | Up to 70% worse. |
| Something small | No | Explaining it takes longer than doing it. |

Prompts: Split this between agents (`split`)

Rests on: `many-read`, `one-writer`, `two-on-one`, `fresh-review`, `parallel`
