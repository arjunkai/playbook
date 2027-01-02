# Make it look good
Claude needs three things from you: your real text, real apps to look at, and your opinion. If only one part looks wrong, try Show me three better versions (prompts/options.md) instead.

### 1. Look at real apps (needs the person)
Open 10 to 30 and point at one you like. Takes: 35 minutes for Claude, 15 for you.

Open real products at the window size you use, and keep looking until you see one you really like.
- **Move on when:** you’ve picked one.
- **Prompts:** Show me real apps like this (`look-real`)
- **Rests on:** `examples-help`, `refs-test`, `p-vs-refs`

### 2. Write the real text (needs the person)
Exactly what each page will say.

Write the real words and numbers for each page before anyone designs it. Try taking out each sentence. If nobody would miss it, leave it out.
- **Move on when:** each page has only what people need.
- **Prompts:** Write the real text (`content`), Make the text sound normal (`plain-words`)
- **Rests on:** `content-test`, `words-less`

### 3. Make three and pick one (needs the person)
Each one from a new chat.

Get two or three complete designs, each from a new chat. Pick one without knowing how each was made.
- **Move on when:** you’ve picked one.
- **Prompts:** Make me three designs (`three`)
- **Rests on:** `parallel`, `taste`, `pick-own`, `judges-wrong`

### 4. Put it in your app
Start with one page.

The design is still a separate page. Now bring it into your real app, starting with one page, until the two match. Then do the other pages. Everything the app could do before should still be there.
- **The AI:** Works on a copy, so you can go back to the old design.
- **Move on when:** the page in your app matches the design at the same size, and nothing is missing.
- **Prompts:** Put the design in my app (`into-app`)
- **Rests on:** `early-working`, `whole-way`

### 5. Put every button on one page
So all your pages match.

Show every button, row, title, box, field and message once, in every state, in dark and light. From then on, every page is built from these.
- **Move on when:** a script finds nothing that isn’t on that page.
- **Prompts:** One page with every button and box (`parts`)
- **Rests on:** `freeze`

Added later: In a list, make the whole row clickable, with a small arrow at the end, instead of repeating the same button in every row. Five outlined “Clean up…” buttons in a column looked out of place. In every other list in the app, you clicked the row itself. (one of arjunkai’s apps, 30 December 2026) Give every row of a list the same columns, each with one left edge, and leave about 40 px between two gray texts. Numbers stood in one column and sentences at the right edge. With only 22 px between them, two gray texts read as one sentence. (one of arjunkai’s apps, 30 December 2026) Whatever has next and previous arrows also goes with the left and right arrow keys, and on a phone with a swipe; the next one moves in beside the finger. Stop touchmove while swiping (a listener with passive:false), else the browser swallows the next press for up to a second. A second finger must end the swipe, so that zooming still works. Leave Alt and an arrow alone: it is Back. (one of arjunkai’s apps, 1 January 2027) Where a list has one button for all (Update all), give every row its own as well, and show the one for all only when two or more rows need it. A list of extensions said Update available in the row, but only Update all could be pressed. VS Code and WordPress have both. Rows that need nothing get no button. (one of arjunkai’s apps, 31 December 2026)

### 6. Go through every screen
Start with the empty one.

Now check every page in every state. Watch what moves while you use it, because screenshots won’t show that.
- **Move on when:** you’ve looked at each one in your own window.
- **Prompts:** List every screen (`map`), Go over every screen (`every-screen`)
- **Rests on:** `moments`

Added later: Look at every page in both the light and the dark look, because something visible in one can vanish in the other. The band behind a heading showed in the dark look. In the light look, the band and the page were both white, so the band disappeared, and no test noticed. (one of arjunkai’s apps, 27 December 2026) Keep an empty page honest: one line and one button, never suggestions that look like the person's own things. A page for saved things showed five suggested ideas while nothing was saved. arjunkai took them for saved items and wondered why none had the bookmark filled in. (Idea Tryouts, 27 December 2026)

### 7. Keep it that way
With a small automatic check.

Once you’ve said yes, the design only changes when you ask for it. A small check catches any size or color that isn’t on the list.
- **Move on when:** the check runs with your other tests.
- **Prompts:** Save the design I picked (`type`)
- **Rests on:** `enforce`, `freeze`

The prompts are in ../prompts/<id>.md.
