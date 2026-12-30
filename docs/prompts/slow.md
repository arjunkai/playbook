### It’s slow (`slow`)
**When:** It lags, takes a long time, or things show up late after the page loads. People also say: slow lag laggy loading wait waiting late pops up jumps freeze speed fast performance takes long website first visit skeleton optimize.

```text
{name} feels slow: {where:where, and what you see}.

First measure, and change nothing. Go from page to page the way I do, with as much data in it as I have, and with the computer slowed down to a quarter of its speed. Write down everything that appears, moves or goes away after the page is there, with the time. Look too at what the app's own log says about that moment, and at how much memory was free.

Then find the cause of each and fix it there. A page may show the last data it had while it loads the new data in the background. Don't just cover up a wait with a spinner.

Measure again in the same way and show me both lists side by side. Say what is still slow, and why.
```

You can add this (It’s a website: check the first visit; One site went from 3.4 seconds to 0.7 before its first words showed up):

```text
It is a website that strangers open. Measure their first visit too: nothing stored yet, a phone four times slower, a slow connection (1.6 Mbit, 150 ms). Four numbers: when the first words are there, when the largest picture is there, how much is loaded, and what moves meanwhile. If the page is empty until its script has run, write its real first screen and the styles into the HTML when it is built. Give each device a picture of the size it needs and reserve the space for it. Use gray placeholder boxes only where something has to be loaded first.
```

Say when it happened and what else you had open. It may not happen when the computer isn’t busy.
