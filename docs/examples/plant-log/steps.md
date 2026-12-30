# Plant Log: built in 49 minutes
This app tells you every morning which of 31 plants need water. Claude built all of it in new chats, from six prompts on this site and three plain sentences. The only thing a person did was pick the design. 49 min of work for Claude Opus 5.6, 9 messages, 6 of them from this site, $12.19 at list prices.

## 1. Three designs to pick from (11 minutes, $3.98, two at a time)
- **Sent:** the prompt `three`
- **Came back:** Here the design came first, although the guide has you describe the app before that. Three separate chats got the same text and the same photos of real apps. One was picked: “the numbers are like an actual dashboard”.

## 2. Describe the app (under a minute, $0.17)
- **Sent:** the prompt `interview`, filled in with “an app called Plant Log that tells me every morning which of my plants need water”
- **Came back:** Claude asked ten questions in one list and suggested an answer to each. One of them is easy to forget: what happens to the four resting plants in March?

## 3. Say yes to the plan (under a minute, $0.07)
- **Sent:** “yes to all of that, the way you would do it”
- **Came back:** The result was one page: what the app is, what it must never do (lose a watering, or leave a thirsty plant off the list without saying so), and a day to decide. It’s a success if it was opened on 12 of 14 mornings and no plant was watered more than a day late.

## 4. The first version (4 minutes, $1.22)
- **Sent:** “yes to all of that. it's only for me, on the laptop in the kitchen, half a minute in the morning. my 31 plants are in plants.csv. it should open with a double click, nothing to install, one simple page”
- **Came back:** Claude built the whole app with the design that was picked. It was also honest about one thing: “Your waterings are kept in the browser, not in a file as we agreed.” So there’s a Save a copy button, and the app reminds you to use it.

## 5. Save every version (under a minute, $0.22)
- **Sent:** the prompt `keep-versions`
- **Came back:** Claude set up Git and saved the first version, with a list of what stays out: keys, passwords, pictures and copies of your data.

## 6. Finish the main feature (8 minutes, $1.81)
- **Sent:** the prompt `slice`, filled in with “open it, press Water on the big monstera and see it leave today's list; open a plant; add one; and tomorrow everything is still there”
- **Came back:** Claude finished the main feature and wrote a test that runs through it. The new version passes all 28 checks. The first one fails 7.

## 7. Click through it (6 minutes, $0.89)
- **Sent:** the prompt `press-it`, filled in with “see what needs water today, water it, and add a new plant”
- **Came back:** Claude clicked every button and found three problems that could cost you something, all in what it had just built. One of them: a double click on Water also waters the next plant.

## 8. Test it like a stranger (8 minutes, $1.83)
- **Sent:** the prompt `fresh-eyes`, filled in with “one person with 31 house plants, who opens it every morning on the laptop in the kitchen”
- **Came back:** A new chat went through 66 mornings by changing the clock and checked each list against its own math. All of them were right. Then it was careless on purpose. A date typed as 12/25/26 was saved in the year 26, and Remove deleted a plant without asking.

## 9. Fix the worst problems (10 minutes, $2.00)
- **Sent:** “somebody new tried the app, their report is report.md. fix what loses something or isnt true, and what made them stop. the small stuff goes on a list for later. then show me it works”
- **Came back:** The nine worst problems are fixed. Claude turned the report into checks: the old version failed 37 of 38, and the new one passes all 47 there are now. The small things went on a list for later.

## What you can learn from it
- Half of the time went into finding and fixing problems, even though the first version had looked finished.
- Three of the messages are plain sentences, and that’s enough: Does a better prompt help?
- Nobody had asked whether it was secure. A security check afterwards found one hole: a saved copy that someone had tampered with could run code when you opened it. Ask for that check before other people use your app: Try to break in (prompts/find-holes.md)
- It isn’t done yet. Two plants can have the same name, it was only tested in Chrome, and nobody has used it for two weeks. A person has to do that.
- Your turn: Build a new app (guides/build.md).
