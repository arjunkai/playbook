# Make it look good
What Claude needs from you: the real texts, real apps to look at, and your eye. Only one part looks wrong? Then take the quick way: Show me three better versions (prompts/options.md).

### 1. Look at real apps (needs the person)
The same job, in use. Takes: 35 minutes for Claude, 15 for you.

Real products, opened live at your window size. Look at them until one makes you say “like this”.
- **Go on when:** you pointed at one.
- **Prompts:** Show me real apps that do this (`look-real`)
- **Rests on:** `examples-help`, `refs-test`, `p-vs-refs`

### 2. Write the real texts (needs the person)
What stands there, word for word.

The real words and numbers of each page, before anything is drawn. Take every sentence away once: if nobody would miss it, it stays away.
- **Go on when:** each page has only what somebody needs.
- **Prompts:** Write the real texts (`content`), Make the words on the screen plain (`plain-words`)
- **Rests on:** `content-test`, `words-less`

### 3. Make three, pick one (needs the person)
Made apart, you don’t know which is which.

Two or three whole looks, each from a new chat. You pick without knowing which is which.
- **Go on when:** you picked one.
- **Prompts:** Make me three samples (`three`)
- **Rests on:** `parallel`, `taste`, `pick-own`, `judges-wrong`

### 4. Put it into your app
One page first, the old look kept.

The sample is a page of its own. Now the look goes into your real app: one page first, beside the sample, until they match. Then the others. Everything the app could do before must still be there.
- **The AI:** Works on a copy, so that the old look can come back.
- **Go on when:** the page in your app and the sample look the same at the same size, and nothing is missing.
- **Prompts:** Put the look into my app (`into-app`)
- **Rests on:** `early-working`, `whole-way`

### 5. Every button on one page
So that all pages look alike.

Button, row, title, box, field, message: each once, in every state, dark and light. Nothing else may be drawn afterwards.
- **Go on when:** a script finds nothing that isn’t on the page.
- **Prompts:** One page with every button and box (`parts`)
- **Rests on:** `freeze`

### 6. Go through every screen
The empty one first.

Now every page in every state, from those parts only. Watch what moves; still pictures hide it.
- **Go on when:** you looked at each in your own window.
- **Prompts:** List every screen (`map`), Go over every screen (`every-screen`)
- **Rests on:** `moments`

Learned since: Look at every page in both the light and the dark look, because something visible in one can vanish in the other. The band behind a heading showed in the dark look. In the light look band and page were both white, so it was gone, and no test had noticed. (one of arjunkai’s apps, 27 December 2026) Keep an empty page honest: one line and one button, never suggestions that look like the person's own things. A page for saved things showed five suggested ideas while nothing was saved. arjunkai took them for saved items and wondered why none had the bookmark filled in. (Idea Tryouts, 27 December 2026)

### 7. Keep it that way
A small check guards it.

Once you said yes, it changes only when you ask for it. A small check refuses any size or colour that isn’t on the list.
- **Go on when:** the check runs with the other tests.
- **Prompts:** Write down the look I picked (`type`)
- **Rests on:** `enforce`, `freeze`

The prompts are in ../prompts/<id>.md.
