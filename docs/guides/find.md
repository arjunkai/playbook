# Research something
Ask one question, send a few agents to look in different places, and only trust sources they actually opened.

### 1. Ask one question
And decide what the answer would change. Takes: 5 minutes.

Write the question in one sentence, and what you’d do differently depending on the answer.
- **Move on when:** you know what you’d do with a yes and with a no.
- **Prompts:** Help me ask the right question (`question`)
- **Rests on:** `ask-first`

### 2. Send agents out
Each one looks somewhere different.

This is where several agents at once really help: one for studies, one for what other people do, and one for what you’ve already tried yourself.
- **The AI:** Gives each one its own instructions. Each writes its own page and names every source it opened.
- **Move on when:** every page has links and numbers.
- **Prompts:** Send agents to find out (`research`)
- **Rests on:** `many-read`

### 3. How sure is it?
Look at who tested it, and how.

A number from a real test is worth more than a famous name, and your own test is worth more than both.
- **Move on when:** you know how big each test was and what could be wrong with it.
- **Prompts:** How sure is this? (`weigh`)
- **Rests on:** `evidence-order`

### 4. Try it yourself
Without knowing which is which.

If it matters, test it. Do the same job both ways and judge the results without knowing which is which. Decide what counts as winning before you look.
- **Move on when:** you’d accept the result either way.
- **Prompts:** Compare two ways fairly (`blind-test`)
- **Rests on:** `own-tests`

### 5. Make a decision
And write it down.

Write down what you found, how sure you are and what you’ll do about it. Then do it.
- **You get:** One small file in `docs/decisions`
- **Move on when:** something has actually changed.
- **Prompts:** Write down what we decided (`decision`)

The prompts are in ../prompts/<id>.md.
