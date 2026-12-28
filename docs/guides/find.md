# Research a question
Ask one question, send several agents to different places, and believe only what was opened.

### 1. One question
And what would change your mind. Takes: 5 minutes.

Write the question in one sentence, and what you will do differently depending on the answer.
- **Go on when:** you know what you’d do with a yes and with a no.
- **Prompts:** Make my question sharp (`question`)
- **Rests on:** `ask-first`

### 2. Send agents out
Each to another place, none sees the others.

Reading is where several agents at once pay off: one for studies, one for what people do, one for what you did yourself.
- **The AI:** Each gets its own brief, writes its own page, and names every source it opened.
- **Go on when:** every page has addresses and numbers.
- **Prompts:** Send agents to find out (`research`)
- **Rests on:** `many-read`

### 3. How sure is it?
How many tests, how big, who says so.

A number from a test beats a famous name. Your own test beats both, for your own case.
- **Go on when:** each claim has a size and a doubt.
- **Prompts:** How sure is this? (`weigh`)
- **Rests on:** `evidence-order`

### 4. Try it on your own case
Blind, with the rule written first.

If it matters, test it: the same job done both ways, judged without knowing which is which. Write down what counts as winning before you look.
- **Go on when:** the result is what you would have accepted either way.
- **Prompts:** A fair test between two ways (`blind-test`)
- **Rests on:** `own-tests`

### 5. One page, one decision
What changes tomorrow.

What was found, how sure, what you do. Then do it.
- **Comes out:** One small file in `docs/decisions`
- **Go on when:** something is different now.
- **Prompts:** Write down what we decided (`decision`)

The prompts are in ../prompts/<id>.md.
