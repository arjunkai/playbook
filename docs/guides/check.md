# Test your app
Using the app finds more bugs than reading the code, and two short tests in new chats find more bugs than one long test does.

### 1. Use it yourself
For something real, start to finish.

Use the app for what it’s made for, with real data, from start to finish. Then look closely at the result.
- **Move on when:** the final result is right.
- **Prompts:** Test it like a real user (`fresh-eyes`)
- **Rests on:** `whole-way`, `use-it`, `room-left`

### 2. Let someone new try it
And listen to what they say.

Give someone who has never seen the app one task and ask them to think out loud. If you can’t find a person, use a new chat.
- **Move on when:** they finish without help.
- **Prompts:** Try it as a new user (`new-person`)
- **Rests on:** `five-users`, `ai-testers`

Added later: Open every page of the app as three made-up people: one with nothing, one with a single item, and one with far too many, in other languages. A page built with arjunkai’s own data broke for all three right away. In a test, 5 of 5 pages held up with this note, and 2 of 5 without it. (one of arjunkai’s apps, 30 December 2026) Have the AI open pages in your own default browser, and run its checks in that browser first. The test tools use Edge, so a sample opened there and had never been tried in Firefox, which arjunkai uses. (one of arjunkai’s apps, 30 December 2026)

### 3. Try to break it
Double clicks, two windows, stopping halfway.

Click everything twice. Open two windows. Close it halfway through. Turn off the internet. Type nonsense. Put a thousand things in a list. Delete something that’s in use and see if you can get it back.
- **Move on when:** nothing gets lost, and everything on the screen is true.
- **Prompts:** Try to break it (`break-it`)
- **Rests on:** `breaks`, `elsewhere`

### 4. Check the numbers
Calculate them a second way.

If people will act on a number, calculate it again from the raw data with separate code.
- **Move on when:** both match, or you know why they don’t.
- **Prompts:** Check the numbers (`numbers`)
- **Rests on:** `independent`

Added later: Where the app states a fact, let it show where that fact came from and when. The app showed something it had “learned” without saying where it came from, and arjunkai asked whether someone had just typed it in. The app already knew the round, day and idea behind it. (Idea Tryouts, 27 December 2026)

### 5. Test it a second time
Only what hasn’t been tried.

A new chat reads the first report and tries only what isn’t in it.
- **Move on when:** it only finds small things.
- **Prompts:** Test what the first one missed (`second-look`)
- **Rests on:** `second-look`

Added later: After the tests have passed, ask which sentences and buttons no test has ever shown on a screen. Seven things built in one day had passed every test without ever appearing on a screen. (one of arjunkai’s apps, 27 December 2026)

### 6. Fix the worst first
The rest goes on a list.

Fix anything that loses work, gives wrong results or stops people from finishing. Put the rest on a list.
- **Move on when:** no serious problems are left.
- **Prompts:** Sort the problems (`sort-findings`)

### 7. Share it with others
And test the download.

Install it the way a stranger would. Update it from the previous version too, and read the release notes as if you were one of the people affected.
- **Move on when:** the old version updates and still works.
- **Prompts:** Get a new version ready (`release`)
- **Rests on:** `who-is-affected`

The prompts are in ../prompts/<id>.md.
