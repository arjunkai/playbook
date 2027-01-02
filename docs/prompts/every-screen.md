### Go over every screen (`every-screen`)
**When:** The design is right, but small things are off. People also say: polish spacing alignment buttons padding pixel ui looks off weird check all pages.

```text
Go over every screen of {name} the way I see it: a window of {size:1400 by 700}, with my own data or a copy of it, every page down to its end. Then with nothing in it, with one thing, with very long words, in a small window, and light and dark.

Take a picture of each and look at the picture, not at the code. Write down what is off: spaces that differ for no reason, edges that don't line up, text that is cut off, the same thing drawn in two ways, two buttons that compete for attention, something that moves when it shouldn't, a blurry picture, a message that doesn't go away.

Measure what a picture doesn't show: is the page wider than the window, how many different sizes and spaces are there, how much empty space is at the end?

Fix each thing where its style is set, so that it's right everywhere. Don't redesign anything, and don't move anything to another place. Then show me before and after side by side, and list what you saw and left alone.
```

If you’ve said the same thing about the whole design twice, polishing won’t fix it. Go to the guide “Make it look good” and pick a different one.

Added later: Let the automatic tests take a picture of every screen they open, then look through all the pictures yourself. The tests already opened every window and rare state, so one added line took 365 pictures. Looking through them took half an hour and showed fifteen bugs, although all tests had passed. (one of arjunkai’s apps, 27 December 2026) Check every warning: does its sign and color say “warning”, and does it have a place of its own? The message that the app wasn't answering was a plain dark box, standing where the running job normally stands. arjunkai didn't recognize it as a warning. (Idea Tryouts, 27 December 2026) Remove a button that repeats another on the same screen, but keep whatever useful thing it did for people. “Start it again” repeated the start button already on screen. It was dropped, and the question people had typed now reappears in the form by itself. (Idea Tryouts, 27 December 2026) Center what stands on a screen between its top edge and whatever lies at the bottom (an arrow, a bar), not between the two edges of the screen. The first screen of a page was centered to the pixel and still looked too low on a phone: 161 px above, 121 px down to the scroll arrow. With 142 and 140 it looks right. (one of arjunkai’s apps, 1 January 2027)
