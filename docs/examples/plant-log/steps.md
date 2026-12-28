# Plant Log, start to finish
An app that says every morning which of 31 plants need water. Claude made all of it, in new chats, from six prompts of this site and three plain sentences. The one thing a person did was pick the look. 49 min of work for Claude Opus 5.6, 9 messages, 6 of them from this site, $12.19 at list prices.

## 1. Three looks, and a pick (11 minutes, $3.98, two at a time)
- **Sent:** the prompt `three`
- **Came back:** Three chats that knew nothing of each other got the same texts and the same photographs of real apps. One was picked: “the numbers are like an actual dashboard”.

## 2. Say what it is (under a minute, $0.17)
- **Sent:** the prompt `interview`, filled in with “an app called Plant Log that tells me every morning which of my plants need water”
- **Came back:** Ten questions in one list, each with the answer Claude thought likely. One that is easy to forget: what happens to the four resting plants in March?

## 3. Say yes (under a minute, $0.07)
- **Sent:** “yes to all of that, the way you would do it”
- **Came back:** One page: what it is, what it must never do (lose a watering, leave a thirsty plant off the list without saying so), and a day to decide. It is a go if it was opened on 12 of 14 mornings and no plant was watered more than a day late.

## 4. The first version (4 minutes, $1.22)
- **Sent:** “yes to all of that. it's only for me, on the laptop in the kitchen, half a minute in the morning. my 31 plants are in plants.csv. it should open with a double click, nothing to install, one simple page”
- **Came back:** The whole app, in the picked look. And one honest sentence: “Your waterings are kept in the browser, not in a file as we agreed.” So there is a button Save a copy, and the app reminds you of it.

## 5. Keep every version (under a minute, $0.22)
- **Sent:** the prompt `keep-versions`
- **Came back:** Git was set up and the first version saved, with a list of what stays out: keys, passwords, pictures, copies of your data.

## 6. One way that really works (8 minutes, $1.81)
- **Sent:** the prompt `slice`, filled in with “open it, press Water on the big monstera and see it leave today's list; open a plant; add one; and tomorrow everything is still there”
- **Came back:** Claude built that way and wrote a test that goes along it. The new version passes all 28 checks, the first one fails 7.

## 7. Use it and show me (6 minutes, $0.89)
- **Sent:** the prompt `press-it`, filled in with “see what needs water today, water it, and add a new plant”
- **Came back:** It pressed every button and found three things that can cost you something, in what it had just built itself. The first: a double click on Water waters the next plant as well.

## 8. A stranger uses it (8 minutes, $1.83)
- **Sent:** the prompt `fresh-eyes`, filled in with “one person with 31 house plants, who opens it every morning on the laptop in the kitchen”
- **Came back:** A new chat went through 66 mornings by moving the clock, and compared each list with its own sums: all right. Then it was careless. A date typed as 12/25/26 was saved in the year 26, and Remove took a plant away without asking.

## 9. Fix what hurts (10 minutes, $2.00)
- **Sent:** “somebody new tried the app, their report is report.md. fix what loses something or isnt true, and what made them stop. the small stuff goes on a list for later. then show me it works”
- **Came back:** The nine worst are mended. Checks were made from the report. The old version failed 37 of 38; the new one passes all 47 there are now. The small things went on a list for later.

## What to take from it
- Half of the time went into finding what was wrong and mending it. The first version had looked finished.
- Three of the messages are plain sentences. That is enough: Does a better prompt help?
- Nobody had asked whether it is safe. A security check afterwards found one hole: a saved copy that somebody had tampered with could run code when you opened it. Ask for it before others use your app: Try to break in (prompts/find-holes.md)
- It isn't done yet. Two plants can have the same name, only Chrome was tried, and nobody has lived with it for two weeks. A person has to do that.
- Your turn: Build a new app (guides/build.md).
