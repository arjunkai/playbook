PB.flows = [
 {
  "id": "build",
  "icon": "hammer",
  "t": "Build a new app",
  "line": "From an idea to something you and other people use. The first six steps take about two days, and most of the big decisions happen there.",
  "back": [
   [
    "samples",
    "real",
    "Don’t like any of them"
   ],
   [
    "live",
    "samples",
    "Changed your mind"
   ],
   [
    "new3",
    "map",
    "People got stuck"
   ]
  ],
  "steps": [
   {
    "id": "page",
    "t": "Describe your app",
    "s": "One page about what it does and who it’s for",
    "time": "15 minutes",
    "lead": "Start with one page and no code. It says what the app is, who will use it and when, the one job it has to do well, and how many days you want to spend on it. Also pick a date when someone will look at it and decide whether to keep going.",
    "you": "Answer Claude’s questions, out loud if that’s easier. “I don’t know” is a fine answer.",
    "claude": "Asks everything in one short list and suggests an answer for each. Then it writes the page and shows it to you.",
    "out": "`docs/one-page.md`, less than a page long",
    "go": "a friend could read it and tell you what the app is for.",
    "prompts": [
     "interview"
    ],
    "why": [
     "ask-first",
     "plan-first",
     "own-world"
    ],
    "gate": true
   },
   {
    "id": "hard",
    "t": "Test the risky part first",
    "s": "Build a rough version and throw it away",
    "time": "an evening",
    "lead": "Most app ideas depend on one thing that might not work. Can an AI really come up with good ideas? Will a plant-watering app still have the right dates after you’ve been away for a week? Test that part first, as roughly as you like, and throw the test away afterwards. If nothing about your app is risky, skip this step.",
    "you": "Judge the result as if you’d paid for it.",
    "claude": "Tells you what the risky part is and builds only enough to test it. Then a new chat, which didn’t build anything, says whether to keep going and why. You decide.",
    "out": "An answer of about five lines in `docs/decisions`",
    "go": "you’ve seen it work with real data, or you’ve decided to stop.",
    "prompts": [
     "hardest"
    ],
    "why": [
     "hard-first",
     "guess-test",
     "stop-rule"
    ]
   },
   {
    "id": "real",
    "t": "Look at real apps",
    "s": "Open 10 to 30 and point at one you like",
    "time": "35 minutes for Claude, 15 for you",
    "lead": "Open 10 to 30 real apps or websites that do a similar job, at the window size you use. All you have to do is say which ones you like.",
    "you": "Look through them and point at one. You don’t have to explain why.",
    "claude": "Opens them without signing in, takes screenshots, measures the text sizes, spacing and grays, and shows you the best ones side by side.",
    "out": "`docs/design/refs/`, with a line for each one: what to borrow, what not to copy, and what only your app has.",
    "go": "you’ve said “I want it like this” about one of them.",
    "prompts": [
     "look-real"
    ],
    "watch": "Skip app store pictures and marketing pages. They don’t show what the app is like to use.",
    "why": [
     "examples-help",
     "kind-first",
     "point",
     "refs-test",
     "direction-person"
    ],
    "gate": true
   },
   {
    "id": "content",
    "t": "Write the real text",
    "s": "Use your own names and numbers",
    "time": "30 minutes",
    "lead": "Write down exactly what the main pages will say, with real names, real numbers and real sentences. Include the awkward ones. A design can look great with made-up names and fall apart once your own data is in it.",
    "you": "Say which pages the app needs. Three are enough to start: the list, one item opened, and adding a new one. Give Claude your own data, or check what it drafts.",
    "claude": "Writes the text for each page, including what it says when it’s empty and what the shortest and longest entries look like.",
    "out": "`docs/design/content.md`",
    "go": "nothing on the pages is a placeholder.",
    "prompts": [
     "content"
    ],
    "why": [
     "content-test"
    ],
    "gate": true
   },
   {
    "id": "samples",
    "t": "Make three designs",
    "s": "Then pick one",
    "time": "6 to 20 minutes each, at the same time",
    "gate": true,
    "lead": "Three new chats each design the main pages without seeing the others’ work. The designs open in your browser and the buttons work. You see them side by side without knowing how each one was made.",
    "you": "Do the same small task in all three. Pick the best one, or say “none of them”.",
    "claude": "Gives the three chats the same text, including an empty page with no data in it yet.",
    "out": "`docs/design/samples/`, plus what you said about them in your own words",
    "go": "you’ve picked one.",
    "prompts": [
     "three"
    ],
    "watch": "If you’ve said twice that the whole style is wrong (“bulky”, “looks like AI”), stop adjusting it. Go back and pick a different real app to start from.",
    "why": [
     "parallel",
     "taste",
     "two-strikes",
     "p-vs-refs",
     "pick-own",
     "same-look",
     "judges-wrong"
    ],
    "pic": "plant-a.jpg",
    "alt": "One of three designs for a small app. It has the real text, and every button works."
   },
   {
    "id": "live",
    "t": "Build one part that works",
    "s": "Then use it for two days",
    "time": "a day for Claude, 15 minutes twice for you",
    "gate": true,
    "lead": "Take the design you picked and make one thing in it really work, from the first click to the result. Use it for something real today and again tomorrow before you say yes.",
    "you": "Use it for real work. When something annoys you, write it down right away.",
    "claude": "Builds that one part and nothing else.",
    "out": "One part that really works, and your yes",
    "go": "you’ve used it on two days and still like it.",
    "prompts": [
     "slice"
    ],
    "watch": "Liking it right away doesn’t count yet. How you feel after a day of using it matters more.",
    "why": [
     "early-working",
     "first-sight",
     "use-it"
    ],
    "short": {
     "lead": "Now the app itself, but only its main job, working from the first click to the result with your real text in it. Use it for something real today and again tomorrow. Then tell Claude what bothers you.",
     "claude": "Builds that one part and nothing else, and makes it look clean and finished."
    }
   },
   {
    "id": "type",
    "t": "Save the design",
    "s": "Sizes, colors and buttons on one page",
    "time": "15 minutes",
    "lead": "Now write down the design you said yes to: text sizes, grays, spacing, corners and buttons. From here on, Claude only uses what’s on that page. Put new design ideas on a list and go through them together later.",
    "claude": "Reads the numbers from the part that works and writes the page. It also makes a page that shows every button and box, and a check that catches anything that doesn’t match.",
    "pic": "step-parts.jpg",
    "alt": "Idea Tryouts’s page with every button and box, in dark and light.",
    "out": "`docs/design/type.md`, one file with all sizes and colors, and one page with every button and box",
    "go": "the check passes for everything built so far.",
    "prompts": [
     "type",
     "parts"
    ],
    "why": [
     "freeze",
     "enforce"
    ]
   },
   {
    "id": "map",
    "t": "List every screen",
    "s": "Include the empty and error screens",
    "time": "an hour",
    "lead": "List every page and every state it can be in. Bugs hide in the ones nobody designed: the first minute with no data, a list with one item, stopping halfway, no internet.",
    "you": "Read the list and add anything you know from real life.",
    "claude": "Goes through every page and writes a line for each state, with what it shows and what you can click.",
    "pic": "step-map.jpg",
    "alt": "Idea Tryouts’s list: 242 screens and states, each with a number and a picture.",
    "out": "`docs/design/map.md`, with a numbered line for each one",
    "go": "you can’t think of anything that’s missing.",
    "prompts": [
     "map"
    ],
    "why": [
     "moments"
    ]
   },
   {
    "id": "slice",
    "t": "Build the rest",
    "s": "One feature at a time",
    "time": "a few hours each",
    "lead": "Build one complete feature, from the first click to the final result, then start the next one. That way you always have something you can use.",
    "you": "Use each one as soon as it works.",
    "claude": "Builds it, writes a test that runs all the way to the final result, and saves the version.",
    "out": "One more feature that works",
    "go": "the test passes all the way through, and you’ve done it once yourself.",
    "prompts": [
     "slice",
     "touches"
    ],
    "watch": "A new feature isn’t done when its own page works. Check that everything after it still comes out right.",
    "why": [
     "whole-way",
     "tests-first",
     "done-when"
    ]
   },
   {
    "id": "fresh",
    "t": "Test it in a new chat",
    "s": "Then again in another new chat",
    "time": "an hour",
    "lead": "Open a new chat that knows nothing about the app and have it use the app like a new user, start to finish. Then another new chat reads that report and tries only what the first one didn’t.",
    "claude": "Runs two new chats, one after the other. They only report problems and don’t fix anything.",
    "out": "A list of problems, worst first, with how to see each one",
    "go": "no serious problems are left.",
    "prompts": [
     "fresh-eyes",
     "second-look",
     "sort-findings"
    ],
    "why": [
     "second-look",
     "fresh-review",
     "ai-testers"
    ]
   },
   {
    "id": "new3",
    "t": "Watch three people use it",
    "s": "20 minutes each, without helping them",
    "time": "an afternoon",
    "lead": "Claude can find what’s broken, but it takes real people to show you what’s confusing. Find three who have never seen the app, give each one a real task, and ask them to think out loud. Fix what you saw, then try three more.",
    "you": "Sit next to them and don’t say anything. It’s harder than it sounds.",
    "claude": "Writes the task and a page for your notes, then sorts what you wrote down.",
    "out": "A list of where each person got stuck",
    "go": "the last three finished without help.",
    "prompts": [
     "newcomers",
     "new-person"
    ],
    "why": [
     "five-users",
     "ai-testers"
    ],
    "gate": true
   },
   {
    "id": "out",
    "t": "Share it with others",
    "s": "Put it online and send the link",
    "time": "an hour",
    "gate": true,
    "lead": "To share it the first time, you need a link and answers to six short questions. Both are in [Share it, and get it on a phone](#/know/onto-phones). Before every new version, test the whole app once more the way a new user would get it.",
    "you": "Say yes. Nothing goes out until you do.",
    "claude": "Walks you through getting a link. For a new version, it tests updating from the version people have now, then writes down what changed and who it affects.",
    "out": "A link people can open, or a new version with a note they understand",
    "go": "someone else has used it for real on their own phone or computer.",
    "prompts": [
     "go-online",
     "release"
    ],
    "why": [
     "who-is-affected",
     "whole-way"
    ]
   }
  ],
  "small": {
   "l": "A small app, just for you? These three steps are enough:",
   "ids": [
    "page",
    "content",
    "live"
   ]
  }
 },
 {
  "id": "change",
  "icon": "square-pen",
  "t": "Change or add something",
  "line": "For an app that already works. Small changes can go straight in. If you can’t describe the change in one sentence, make a short plan first.",
  "back": [
   [
    "see",
    "say",
    "Not what I meant"
   ],
   [
    "touch",
    "do",
    "It broke something"
   ]
  ],
  "steps": [
   {
    "id": "say",
    "t": "Say what should change",
    "s": "And why you want it",
    "time": "2 minutes",
    "lead": "Say what you want to be able to do, and why. Add a screenshot of how it looks now and a picture of what you’d like.",
    "you": "Ask for one change at a time, and mention anything that has to stay the same.",
    "go": "Claude can repeat it in one sentence and gets it right.",
    "prompts": [
     "change"
    ],
    "why": [
     "ask-first"
    ]
   },
   {
    "id": "size",
    "t": "Small or big?",
    "s": "Big changes get a plan first",
    "time": "1 minute",
    "lead": "If the change fits in one sentence, just ask for it. If it affects several places, or you aren’t sure what you want, ask for a ten-line plan and read it.",
    "claude": "Reads the code it would touch, then writes the plan: what changes, what stays the same, and how you can tell it works.",
    "go": "the plan says how you’ll check it.",
    "prompts": [
     "plan"
    ],
    "why": [
     "plan-first"
    ]
   },
   {
    "id": "see",
    "t": "Preview it",
    "s": "For anything you can see",
    "time": "10 to 30 minutes",
    "gate": true,
    "lead": "If the change shows on the screen, ask for a preview you can click, next to how it looks now, before Claude touches the app.",
    "you": "Say yes, or say what’s wrong with it.",
    "go": "you’ve said yes to the preview.",
    "prompts": [
     "options"
    ],
    "why": [
     "parallel"
    ]
   },
   {
    "id": "do",
    "t": "Build it",
    "s": "With a test for it",
    "lead": "Now make the change, as small as possible, with a test that would fail without it.",
    "out": "One small change",
    "go": "the test fails without the change and passes with it.",
    "prompts": [
     "slice"
    ],
    "why": [
     "tests-first"
    ]
   },
   {
    "id": "touch",
    "t": "What else does it affect?",
    "s": "Check everything that uses it",
    "lead": "Check everything that depends on what you changed: other pages that show the same number, saved files, and the final result.",
    "claude": "Lists every place that uses it, and tries each one.",
    "go": "everything on the list has been tried.",
    "prompts": [
     "touches"
    ],
    "why": [
     "whole-way",
     "elsewhere"
    ]
   },
   {
    "id": "note",
    "t": "Write down one lesson",
    "s": "Only if it could happen again",
    "lead": "If something surprised you, add a line to the project notes. If an automatic test can catch it, add the test instead.",
    "out": "At most one new line in `CLAUDE.md`",
    "go": "the notes are still short.",
    "prompts": [
     "lesson"
    ],
    "why": [
     "short-notes",
     "enforce"
    ]
   }
  ]
 },
 {
  "id": "fix",
  "icon": "bug",
  "t": "Fix something broken",
  "line": "Find out why it broke before you change anything. Then look for the same mistake in other places.",
  "back": [
   [
    "cause",
    "show",
    "Can’t make it happen"
   ],
   [
    "prove",
    "mend",
    "Still broken"
   ]
  ],
  "steps": [
   {
    "id": "show",
    "t": "Make it happen again",
    "s": "The steps, and what you saw",
    "time": "10 minutes",
    "lead": "Before you fix a bug, find the steps that make it happen every time.",
    "you": "Tell Claude what you did, what you expected and what happened instead. A screenshot helps the most.",
    "claude": "Follows the same steps and shows you that it sees the same problem.",
    "go": "you can make it happen whenever you want.",
    "prompts": [
     "bug",
     "slow"
    ],
    "why": [
     "reproduce"
    ]
   },
   {
    "id": "cause",
    "t": "Find the cause",
    "s": "Ask why it happens",
    "lead": "Ask for the cause in plain words, and for proof. If you fix a bug without knowing the cause, it often comes back.",
    "go": "Claude can explain why it happens and predict another case where it will.",
    "prompts": [
     "cause",
     "unstick"
    ]
   },
   {
    "id": "test",
    "t": "Write a test that fails",
    "s": "Before you fix anything",
    "lead": "Write a test that shows the bug. It should fail right now.",
    "go": "it fails because of this bug.",
    "why": [
     "tests-first"
    ]
   },
   {
    "id": "mend",
    "t": "Fix it",
    "s": "Only the cause",
    "lead": "Make the smallest change that fixes the cause. Leave any cleanup for later.",
    "go": "the new test passes, and so do all the others."
   },
   {
    "id": "prove",
    "t": "Look for it in other places",
    "s": "It’s probably there more than once",
    "lead": "If a mistake was made once, it was probably made somewhere else too. Search the rest of the app for it.",
    "go": "the others are fixed or on a list.",
    "prompts": [
     "family"
    ],
    "why": [
     "siblings"
    ]
   },
   {
    "id": "tell",
    "t": "Tell the people affected",
    "s": "If other people use it",
    "lead": "If the bug could have changed someone’s results or lost their work, tell them plainly and say what to do about it.",
    "out": "Two lines in the release notes",
    "go": "someone affected would know it from reading them.",
    "prompts": [
     "release"
    ],
    "why": [
     "who-is-affected"
    ]
   }
  ]
 },
 {
  "id": "look",
  "icon": "palette",
  "t": "Make it look good",
  "line": "Claude needs three things from you: your real text, real apps to look at, and your opinion. If only one part looks wrong, try [Show me three better versions](#/prompts/options) instead.",
  "back": [
   [
    "pick",
    "photo",
    "Don’t like any of them"
   ],
   [
    "moments",
    "parts",
    "Something is missing"
   ]
  ],
  "steps": [
   {
    "id": "photo",
    "t": "Look at real apps",
    "s": "Open 10 to 30 and point at one you like",
    "time": "35 minutes for Claude, 15 for you",
    "lead": "Open real products at the window size you use, and keep looking until you see one you really like.",
    "prompts": [
     "look-real"
    ],
    "go": "you’ve picked one.",
    "why": [
     "examples-help",
     "refs-test",
     "p-vs-refs"
    ],
    "gate": true
   },
   {
    "id": "words",
    "t": "Write the real text",
    "s": "Exactly what each page will say",
    "lead": "Write the real words and numbers for each page before anyone designs it. Try taking out each sentence. If nobody would miss it, leave it out.",
    "prompts": [
     "content",
     "plain-words"
    ],
    "go": "each page has only what people need.",
    "why": [
     "content-test",
     "words-less"
    ],
    "gate": true
   },
   {
    "id": "pick",
    "t": "Make three and pick one",
    "s": "Each one from a new chat",
    "gate": true,
    "lead": "Get two or three complete designs, each from a new chat. Pick one without knowing how each was made.",
    "prompts": [
     "three"
    ],
    "go": "you’ve picked one.",
    "why": [
     "parallel",
     "taste",
     "pick-own",
     "judges-wrong"
    ]
   },
   {
    "id": "into",
    "t": "Put it in your app",
    "s": "Start with one page",
    "lead": "The design is still a separate page. Now bring it into your real app, starting with one page, until the two match. Then do the other pages. Everything the app could do before should still be there.",
    "claude": "Works on a copy, so you can go back to the old design.",
    "go": "the page in your app matches the design at the same size, and nothing is missing.",
    "prompts": [
     "into-app"
    ],
    "why": [
     "early-working",
     "whole-way"
    ]
   },
   {
    "id": "parts",
    "t": "Put every button on one page",
    "s": "So all your pages match",
    "lead": "Show every button, row, title, box, field and message once, in every state, in dark and light. From then on, every page is built from these.",
    "pic": "step-parts.jpg",
    "alt": "Idea Tryouts’s page with every button and box, in dark and light.",
    "prompts": [
     "parts"
    ],
    "go": "a script finds nothing that isn’t on that page.",
    "why": [
     "freeze"
    ]
   },
   {
    "id": "moments",
    "t": "Go through every screen",
    "s": "Start with the empty one",
    "lead": "Now check every page in every state. Watch what moves while you use it, because screenshots won’t show that.",
    "pic": "step-first.jpg",
    "alt": "The emptiest screen was designed first: a town with one AI and nothing in it yet.",
    "prompts": [
     "map",
     "every-screen"
    ],
    "go": "you’ve looked at each one in your own window.",
    "why": [
     "moments"
    ]
   },
   {
    "id": "freeze",
    "t": "Keep it that way",
    "s": "With a small automatic check",
    "lead": "Once you’ve said yes, the design only changes when you ask for it. A small check catches any size or color that isn’t on the list.",
    "prompts": [
     "type"
    ],
    "go": "the check runs with your other tests.",
    "why": [
     "enforce",
     "freeze"
    ]
   }
  ]
 },
 {
  "id": "check",
  "icon": "shield-check",
  "t": "Test your app",
  "line": "Using the app finds more bugs than reading the code, and two short tests in new chats find more bugs than one long test does.",
  "back": [
   [
    "decide",
    "own",
    "Fixed it? Test it again"
   ]
  ],
  "steps": [
   {
    "id": "own",
    "t": "Use it yourself",
    "s": "For something real, start to finish",
    "lead": "Use the app for what it’s made for, with real data, from start to finish. Then look closely at the result.",
    "prompts": [
     "fresh-eyes"
    ],
    "go": "the final result is right.",
    "why": [
     "whole-way",
     "use-it",
     "room-left"
    ]
   },
   {
    "id": "new",
    "t": "Let someone new try it",
    "s": "And listen to what they say",
    "lead": "Give someone who has never seen the app one task and ask them to think out loud. If you can’t find a person, use a new chat.",
    "prompts": [
     "new-person"
    ],
    "go": "they finish without help.",
    "why": [
     "five-users",
     "ai-testers"
    ]
   },
   {
    "id": "break",
    "t": "Try to break it",
    "s": "Double clicks, two windows, stopping halfway",
    "lead": "Click everything twice. Open two windows. Close it halfway through. Turn off the internet. Type nonsense. Put a thousand things in a list. Delete something that’s in use and see if you can get it back.",
    "prompts": [
     "break-it"
    ],
    "go": "nothing gets lost, and everything on the screen is true.",
    "why": [
     "breaks",
     "elsewhere"
    ]
   },
   {
    "id": "numbers",
    "t": "Check the numbers",
    "s": "Calculate them a second way",
    "lead": "If people will act on a number, calculate it again from the raw data with separate code.",
    "prompts": [
     "numbers"
    ],
    "go": "both match, or you know why they don’t.",
    "why": [
     "independent"
    ]
   },
   {
    "id": "second",
    "t": "Test it a second time",
    "s": "Only what hasn’t been tried",
    "lead": "A new chat reads the first report and tries only what isn’t in it.",
    "prompts": [
     "second-look"
    ],
    "go": "it only finds small things.",
    "why": [
     "second-look"
    ]
   },
   {
    "id": "decide",
    "t": "Fix the worst first",
    "s": "The rest goes on a list",
    "lead": "Fix anything that loses work, gives wrong results or stops people from finishing. Put the rest on a list.",
    "prompts": [
     "sort-findings"
    ],
    "go": "no serious problems are left."
   },
   {
    "id": "release",
    "t": "Share it with others",
    "s": "And test the download",
    "lead": "Install it the way a stranger would. Update it from the previous version too, and read the release notes as if you were one of the people affected.",
    "prompts": [
     "release"
    ],
    "go": "the old version updates and still works.",
    "why": [
     "who-is-affected"
    ]
   }
  ]
 },
 {
  "id": "find",
  "icon": "telescope",
  "t": "Research something",
  "line": "Ask one question, send a few agents to look in different places, and only trust sources they actually opened.",
  "back": [
   [
    "weigh",
    "ask",
    "It was the wrong question"
   ]
  ],
  "steps": [
   {
    "id": "ask",
    "t": "Ask one question",
    "s": "And decide what the answer would change",
    "time": "5 minutes",
    "lead": "Write the question in one sentence, and what you’d do differently depending on the answer.",
    "go": "you know what you’d do with a yes and with a no.",
    "prompts": [
     "question"
    ],
    "why": [
     "ask-first"
    ]
   },
   {
    "id": "send",
    "t": "Send agents out",
    "s": "Each one looks somewhere different",
    "lead": "This is where several agents at once really help: one for studies, one for what other people do, and one for what you’ve already tried yourself.",
    "claude": "Gives each one its own instructions. Each writes its own page and names every source it opened.",
    "go": "every page has links and numbers.",
    "prompts": [
     "research"
    ],
    "why": [
     "many-read"
    ]
   },
   {
    "id": "weigh",
    "t": "How sure is it?",
    "s": "Look at who tested it, and how",
    "lead": "A number from a real test is worth more than a famous name, and your own test is worth more than both.",
    "go": "you know how big each test was and what could be wrong with it.",
    "prompts": [
     "weigh"
    ],
    "why": [
     "evidence-order"
    ]
   },
   {
    "id": "test",
    "t": "Try it yourself",
    "s": "Without knowing which is which",
    "lead": "If it matters, test it. Do the same job both ways and judge the results without knowing which is which. Decide what counts as winning before you look.",
    "go": "you’d accept the result either way.",
    "prompts": [
     "blind-test"
    ],
    "why": [
     "own-tests"
    ]
   },
   {
    "id": "decide",
    "t": "Make a decision",
    "s": "And write it down",
    "lead": "Write down what you found, how sure you are and what you’ll do about it. Then do it.",
    "out": "One small file in `docs/decisions`",
    "go": "something has actually changed.",
    "prompts": [
     "decision"
    ]
   }
  ]
 },
 {
  "id": "night",
  "icon": "moon",
  "t": "Let Claude work alone",
  "line": "For overnight, or while you’re out. It works well when the task and its limits are written down, and only one agent changes the files.",
  "back": [
   [
    "watch",
    "write",
    "It went in the wrong direction"
   ]
  ],
  "steps": [
   {
    "id": "write",
    "t": "Write down the task",
    "s": "The goal, the limits, and when it’s done",
    "time": "10 minutes",
    "lead": "Write down the goal, how Claude can tell it’s done, what it must not touch, and what to do if it gets stuck: pick the safe option, write it down and keep going.",
    "go": "someone else could read it and tell whether the work is finished.",
    "prompts": [
     "night-job"
    ],
    "why": [
     "done-when"
    ]
   },
   {
    "id": "split",
    "t": "Two agents at most",
    "s": "And only one changes files",
    "lead": "Agents can read, search and check at the same time, but run two at most. More than that can use up your limit within an hour. Only one of them should change files.",
    "go": "no two agents change the same files.",
    "prompts": [
     "split"
    ],
    "why": [
     "many-read",
     "one-writer",
     "two-on-one",
     "night-lost"
    ]
   },
   {
    "id": "safe",
    "t": "Work on a copy",
    "s": "Nothing goes public while you sleep",
    "lead": "Have it work on a branch or a copy. Nothing gets sent, published or permanently deleted while you’re asleep.",
    "go": "the worst that can happen is that you throw the copy away.",
    "why": [
     "branches"
    ]
   },
   {
    "id": "watch",
    "t": "Let it check its own work",
    "s": "And restart itself if it stops",
    "lead": "After every step it runs tests or takes screenshots, and adds a line to `NOW.md`. An hourly timer starts it again if a usage limit or an error stopped it.",
    "go": "the notes always say how far it has gotten.",
    "prompts": [
     "progress"
    ],
    "why": [
     "done-when",
     "context-rot",
     "night-lost"
    ]
   },
   {
    "id": "morning",
    "t": "A page for the morning",
    "s": "What got done, and what you need to decide",
    "lead": "One short page: what works now and where to look, what didn’t work, and what you need to decide, with a suggestion for each.",
    "go": "you know where things stand in two minutes.",
    "prompts": [
     "morning"
    ]
   }
  ]
 },
 {
  "id": "hand",
  "icon": "send",
  "t": "Pick up where you left off",
  "line": "For a new chat, another computer, or you in two weeks. One short page in the project works better than a long chat nobody will read again.",
  "back": [
   [
    "try",
    "page",
    "It had a question"
   ]
  ],
  "steps": [
   {
    "id": "stop",
    "t": "Stop at a good point",
    "s": "Saved, with all tests passing",
    "lead": "Stop when something works, even if it’s less than you planned. A half-finished change is hard to pick up again.",
    "go": "it runs and it’s saved.",
    "why": [
     "fresh-session"
    ]
   },
   {
    "id": "page",
    "t": "Write one page",
    "s": "Where things stand and what’s next",
    "lead": "Where it stands, the next three things to do, what you tried that didn’t work, what not to touch, and anything you said that matters, in your own words.",
    "out": "`NOW.md`, rewritten each time so it stays short",
    "go": "it’s less than a page.",
    "prompts": [
     "handover"
    ],
    "why": [
     "notes-for-next",
     "now-history"
    ]
   },
   {
    "id": "one",
    "t": "Split the work",
    "s": "If you use two computers",
    "lead": "Each computer or chat gets its own branch and its own part of the app. A shared list says who’s doing what.",
    "go": "no two chats change the same files.",
    "prompts": [
     "who-has-what"
    ],
    "why": [
     "one-writer",
     "list-finished"
    ]
   },
   {
    "id": "try",
    "t": "Test the page in a new chat",
    "s": "Give it nothing else",
    "lead": "Have a new chat read the page and say what it would do first. If it gets that wrong, fix the page.",
    "go": "it starts with the right thing.",
    "prompts": [
     "pick-up"
    ],
    "why": [
     "fresh-session"
    ]
   }
  ]
 }
];
