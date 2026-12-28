PB.flows = [
 {
  "id": "build",
  "icon": "hammer",
  "t": "Build a new app",
  "line": "From an idea to something you use every day, and others can too. The first six steps take about two days and decide nearly everything.",
  "back": [
   [
    "samples",
    "real",
    "None of them"
   ],
   [
    "live",
    "samples",
    "Not it yet"
   ],
   [
    "new3",
    "map",
    "They got stuck"
   ]
  ],
  "steps": [
   {
    "id": "page",
    "t": "Describe your app",
    "s": "What it is, for whom, and when to stop",
    "time": "15 minutes",
    "lead": "Before any code: one page that says what the app is, who opens it and when, the one job it must do well, and how many days it is worth to you. Also the date on which somebody looks at it and says stop or go.",
    "you": "Answer questions, by voice if you like. “I don’t know” is a good answer.",
    "claude": "Asks everything in one short list, each with the answer it thinks likely. Then writes the page and reads it back.",
    "out": "`docs/one-page.md`, under a page.",
    "go": "you could read it to a friend and they would know in a minute what it is for.",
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
    "s": "Roughly, then thrown away",
    "time": "an evening",
    "lead": "Most ideas have one part that could make the whole thing pointless. Can an AI really find good ideas? Is the plant list right if you go away for a week? Try exactly that part first, as roughly as you like, before anything is made pretty. Then throw the try away. If nothing about your app is risky, skip this step.",
    "you": "Judge the result as if you had paid for it.",
    "claude": "Says what the risky part is, and builds only what tests it. Then a new chat that built nothing says stop or go, with its reasons; you decide.",
    "out": "An answer, in five lines, in `docs/decisions`",
    "go": "you have seen it work on the real thing, or you stopped.",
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
    "s": "In use, not their adverts",
    "time": "35 minutes for Claude, 15 for you",
    "lead": "Open about ten to thirty real products that do the same kind of job, live, at your own window size. You only have to point: like this, not like that.",
    "you": "Look, and point at one. You don’t need to say why.",
    "claude": "Opens them without signing in, photographs them, measures text, rows, greys and spacing, and shows you the best side by side.",
    "out": "`docs/design/refs/`, and one line each: what to take, what not to copy, what only yours has.",
    "go": "there is one where you said “like this”.",
    "prompts": [
     "look-real"
    ],
    "watch": "No app-store pictures and no selling pages: they show nothing of how it is to use.",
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
    "t": "Write the real texts",
    "s": "Word for word, nothing invented",
    "time": "30 minutes",
    "lead": "Write down exactly what stands on the main pages: real names, real numbers, real sentences, also the odd ones. A sample is only worth judging with the real thing in it: a page can look good with invented names and fall apart with yours.",
    "you": "Say which pages your app will have; three are enough to begin with: the list, one thing opened, adding a new one. Give it your own data, or check what Claude drafts: would this really stand there?",
    "claude": "Writes the content page by page, with the empty, the shortest and the longest case.",
    "out": "`docs/design/content.md`",
    "go": "nothing in it says “example”.",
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
    "t": "Make three samples",
    "s": "Made apart, you pick one",
    "time": "6 to 20 minutes each, at the same time",
    "gate": true,
    "lead": "Three whole samples of the main pages, each from a new chat that doesn’t know the others. They open in the browser and the buttons work. You see them side by side, without knowing how each was made.",
    "you": "Do the same small job in each. Point at the best one, or say “none”.",
    "claude": "Three new chats get the same texts, also the case with nothing in it yet.",
    "out": "`docs/design/samples/`, and your words, written down as you said them.",
    "go": "you pointed at one.",
    "prompts": [
     "three"
    ],
    "watch": "If the whole kind of design is wrong for you (“bulky”, “like AI”) and you say so for the second time, stop mending: go back and point at another real app.",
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
    "alt": "One of three samples for a small app: the real texts, and everything can be pressed."
   },
   {
    "id": "live",
    "t": "Build one part that works",
    "s": "You use it on two days",
    "time": "a day for Claude, two times 15 minutes for you",
    "gate": true,
    "lead": "The picked sample, with one way through it that really works from the first press to the result. Use it for a real job today and again tomorrow. Only then say yes.",
    "you": "Do your real work with it. Note what annoys you the moment it does.",
    "claude": "Builds that one way, nothing beside it.",
    "out": "One working way through, and your yes.",
    "go": "you used it on two days and it is still the one.",
    "prompts": [
     "slice"
    ],
    "watch": "First praise isn’t a yes. Taste after a day is worth more than taste at first sight.",
    "why": [
     "early-working",
     "first-sight",
     "use-it"
    ],
    "short": {
     "lead": "Now the app itself, but only its main job: one way through it that really works, from the first press to the result, with your real texts in it. Use it for real today and again tomorrow. Then say what bothers you.",
     "claude": "Builds that one way and nothing beside it, and makes it look clean and finished."
    }
   },
   {
    "id": "type",
    "t": "Write the look down",
    "s": "So that it stays the same",
    "time": "15 minutes",
    "lead": "Now set what you said yes to: text sizes, greys, spacing, corners, the parts. From here on nothing is drawn that isn’t on that page. Wishes go on a list for one later date.",
    "claude": "Reads the numbers from the working piece, writes the page, draws every part in every state, and makes a check that refuses anything else.",
    "pic": "step-parts.jpg",
    "alt": "Idea Tryouts’s page of parts, dark beside light.",
    "out": "`docs/design/type.md`, one file with all sizes and colours, one page with every button and box",
    "go": "the check passes on everything there is.",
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
    "s": "Also the empty and the broken one",
    "time": "an hour",
    "lead": "List every page and every state it can be in. Faults live in the moments nobody drew: the first minute, one thing, a stop half-way, no answer.",
    "you": "Read the list and add what you know from real life.",
    "claude": "Goes through every page and writes one line for each moment: what must show, what can be pressed.",
    "pic": "step-map.jpg",
    "alt": "Idea Tryouts’s map: 242 moments, each with a number and a picture.",
    "out": "`docs/design/map.md`, one line each, numbered",
    "go": "you can’t think of a moment that isn’t on it.",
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
    "s": "One thing at a time, to its end",
    "time": "a few hours each",
    "lead": "Not page by page. One whole job your app does, from the first press to what comes out at the end; then the next. Each is something you can use.",
    "you": "Use each one the moment it works.",
    "claude": "Builds it, with a test that goes the whole way to the last result, and saves it.",
    "out": "Something that works, every time",
    "go": "the test goes to the end, and you have done it once by hand.",
    "prompts": [
     "slice",
     "touches"
    ],
    "watch": "A new feature isn’t done when its own page works. It is done when everything after it still comes out right.",
    "why": [
     "whole-way",
     "tests-first",
     "done-when"
    ]
   },
   {
    "id": "fresh",
    "t": "Let a new chat test it",
    "s": "One that knows nothing, then a second",
    "time": "an hour",
    "lead": "A new chat that knows nothing about the app uses it like a new person, to the end. Then another one reads that report and tries only what the first did not.",
    "claude": "Two new chats, one after the other. They report; they don’t mend.",
    "out": "What breaks, worst first, each with how to see it",
    "go": "nothing serious is left.",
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
    "s": "20 minutes each, you stay silent",
    "time": "an afternoon",
    "lead": "AI finds what is broken. Only people show what confuses people. Three who have never seen it, one real task each, thinking aloud. Mend, then three more.",
    "you": "Sit beside them and say nothing. It is hard.",
    "claude": "Writes the task and the note sheet, and sorts what you wrote down.",
    "out": "Where each of them hesitated",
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
    "t": "Give it to others",
    "s": "An address, then new versions",
    "time": "an hour",
    "gate": true,
    "lead": "The first time it needs an address and six short questions answered: [Get it to others, and onto a phone](#/know/onto-phones). Every later version goes the whole way once more, from the outside.",
    "you": "Say yes. Nothing goes out without it.",
    "claude": "Leads you to the address. For a new version: tries it from the one people have now, and writes what changed and who is affected.",
    "out": "An address people can open, or a new version and a note they understand",
    "go": "somebody else did the main job with it on their own phone or computer.",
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
   "l": "A small app, just for you? These three are enough:",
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
  "line": "For an app that already works. Small things go straight in; anything you can’t say in one sentence gets a short plan first.",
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
    "t": "Say what should be different",
    "s": "The result, not the way there",
    "time": "2 minutes",
    "lead": "Say what you want to be able to do, and why. Add a picture of now, and of what you would like.",
    "you": "One change at a time. What must stay as it is belongs in it too.",
    "go": "Claude can say it back in one sentence and it is what you meant.",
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
    "s": "Straight in, or a plan first",
    "time": "1 minute",
    "lead": "If the change fits in one sentence, let it be done. If it touches several places, or you aren’t sure what you want, ask for a plan of ten lines and read it.",
    "claude": "Reads the parts it touches, then writes the plan: what changes, what doesn’t, how you will see that it works.",
    "go": "the plan says how you will check it.",
    "prompts": [
     "plan"
    ],
    "why": [
     "plan-first"
    ]
   },
   {
    "id": "see",
    "t": "See it first",
    "s": "If it shows on the screen",
    "time": "10 to 30 minutes",
    "gate": true,
    "lead": "For anything you can see: a sketch you can press, beside how it is now, before the app is touched.",
    "you": "Pick, or say what is off.",
    "go": "you say yes to the sketch.",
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
    "s": "With a test that goes the whole way",
    "lead": "Then the change itself, as small as it can be, with a test that would fail without it.",
    "out": "One change that does one thing",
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
    "t": "What else does it change?",
    "s": "Everything that comes after it",
    "lead": "Go through what comes after it: other pages that show the same number, saved files, the last result.",
    "claude": "Lists every place that reads what was changed, and tries each.",
    "go": "the list is empty.",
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
    "t": "Write one line down",
    "s": "Only if it would bite again",
    "lead": "If something surprised you, one line goes into the notes. If a check can enforce it, a check is better than a line.",
    "out": "At most one line in `CLAUDE.md`",
    "go": "the notes got no longer than they had to.",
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
  "t": "Fix something that is broken",
  "line": "Find the cause before touching anything. Then look for the same mistake in other places.",
  "back": [
   [
    "cause",
    "show",
    "Can’t make it happen"
   ],
   [
    "prove",
    "mend",
    "Still there"
   ]
  ],
  "steps": [
   {
    "id": "show",
    "t": "Make it happen again",
    "s": "The steps, and what you saw",
    "time": "10 minutes",
    "lead": "Nothing is mended before it can be made to happen on purpose.",
    "you": "What you did, what you expected, what came instead. A picture says most of it.",
    "claude": "Does the same steps and shows that it sees the same thing.",
    "go": "it happens every time, on purpose.",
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
    "s": "Not the place where it shows",
    "lead": "Ask for the cause in plain words, and for the proof. A mend without a cause comes back.",
    "go": "it can say why it happens, and predict one other case.",
    "prompts": [
     "cause",
     "unstick"
    ]
   },
   {
    "id": "test",
    "t": "A test that fails",
    "s": "Before the mend",
    "lead": "First the test that shows the fault. It fails now.",
    "go": "it fails for the right reason.",
    "why": [
     "tests-first"
    ]
   },
   {
    "id": "mend",
    "t": "Mend it, small",
    "s": "The cause, nothing else",
    "lead": "The smallest change that removes the cause. No tidying on the way.",
    "go": "the test passes, and all the others still do."
   },
   {
    "id": "prove",
    "t": "Look for it elsewhere",
    "s": "It may not be alone",
    "lead": "The same mistake is rarely made once. Search for the same pattern in the rest of the app.",
    "go": "the others are mended or listed.",
    "prompts": [
     "family"
    ],
    "why": [
     "siblings"
    ]
   },
   {
    "id": "tell",
    "t": "Tell whoever was affected",
    "s": "If others use it",
    "lead": "If the fault could have changed somebody’s results or lost their work, say so plainly, with what to do.",
    "out": "Two lines in the notes of the version",
    "go": "somebody affected would know it from reading them.",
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
  "line": "What Claude needs from you: the real texts, real apps to look at, and your eye. Only one part looks wrong? Then take the quick way: [Show me three better versions](#/prompts/options).",
  "back": [
   [
    "pick",
    "photo",
    "None of them"
   ],
   [
    "moments",
    "parts",
    "A part is missing"
   ]
  ],
  "steps": [
   {
    "id": "photo",
    "t": "Look at real apps",
    "s": "The same job, in use",
    "time": "35 minutes for Claude, 15 for you",
    "lead": "Real products, opened live at your window size. Look at them until one makes you say “like this”.",
    "prompts": [
     "look-real"
    ],
    "go": "you pointed at one.",
    "why": [
     "examples-help",
     "refs-test",
     "p-vs-refs"
    ],
    "gate": true
   },
   {
    "id": "words",
    "t": "Write the real texts",
    "s": "What stands there, word for word",
    "lead": "The real words and numbers of each page, before anything is drawn. Take every sentence away once: if nobody would miss it, it stays away.",
    "prompts": [
     "content",
     "plain-words"
    ],
    "go": "each page has only what somebody needs.",
    "why": [
     "content-test",
     "words-less"
    ],
    "gate": true
   },
   {
    "id": "pick",
    "t": "Make three, pick one",
    "s": "Made apart, you don’t know which is which",
    "gate": true,
    "lead": "Two or three whole looks, each from a new chat. You pick without knowing which is which.",
    "prompts": [
     "three"
    ],
    "go": "you picked one.",
    "why": [
     "parallel",
     "taste",
     "pick-own",
     "judges-wrong"
    ]
   },
   {
    "id": "into",
    "t": "Put it into your app",
    "s": "One page first, the old look kept",
    "lead": "The sample is a page of its own. Now the look goes into your real app: one page first, beside the sample, until they match. Then the others. Everything the app could do before must still be there.",
    "claude": "Works on a copy, so that the old look can come back.",
    "go": "the page in your app and the sample look the same at the same size, and nothing is missing.",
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
    "t": "Every button on one page",
    "s": "So that all pages look alike",
    "lead": "Button, row, title, box, field, message: each once, in every state, dark and light. Nothing else may be drawn afterwards.",
    "pic": "step-parts.jpg",
    "alt": "Idea Tryouts’s page of parts, dark beside light.",
    "prompts": [
     "parts"
    ],
    "go": "a script finds nothing that isn’t on the page.",
    "why": [
     "freeze"
    ]
   },
   {
    "id": "moments",
    "t": "Go through every screen",
    "s": "The empty one first",
    "lead": "Now every page in every state, from those parts only. Watch what moves; still pictures hide it.",
    "pic": "step-first.jpg",
    "alt": "The smallest case, drawn first: a town with one AI and nothing in it yet.",
    "prompts": [
     "map",
     "every-screen"
    ],
    "go": "you looked at each in your own window.",
    "why": [
     "moments"
    ]
   },
   {
    "id": "freeze",
    "t": "Keep it that way",
    "s": "A small check guards it",
    "lead": "Once you said yes, it changes only when you ask for it. A small check refuses any size or colour that isn’t on the list.",
    "prompts": [
     "type"
    ],
    "go": "the check runs with the other tests.",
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
  "t": "Check it before others use it",
  "line": "Using it finds more than reading it. Two fresh looks find more than one long one.",
  "back": [
   [
    "decide",
    "own",
    "Mended: look again"
   ]
  ],
  "steps": [
   {
    "id": "own",
    "t": "Do its main job yourself",
    "s": "For real, to the end",
    "lead": "Do what the app is for, with real things, from start to finish, and look at what comes out at the end.",
    "prompts": [
     "fresh-eyes"
    ],
    "go": "the last result is right.",
    "why": [
     "whole-way",
     "use-it",
     "room-left"
    ]
   },
   {
    "id": "new",
    "t": "Let somebody new try it",
    "s": "Knows nothing, says what they think",
    "lead": "Somebody who has never seen it gets one task and thinks aloud. A real person if you can get one; else a new chat.",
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
    "s": "Twice, half-way, two windows",
    "lead": "Press twice. Two windows. Close in the middle. Pull the plug. Type nonsense. Fill a list with a thousand things. Delete something that is in use, and see whether it can come back.",
    "prompts": [
     "break-it"
    ],
    "go": "nothing is lost and nothing lies.",
    "why": [
     "breaks",
     "elsewhere"
    ]
   },
   {
    "id": "numbers",
    "t": "Check the numbers",
    "s": "Work them out another way",
    "lead": "Every number people will act on is worked out a second time from the raw data, by separate code.",
    "prompts": [
     "numbers"
    ],
    "go": "they agree, or you know why not.",
    "why": [
     "independent"
    ]
   },
   {
    "id": "second",
    "t": "A second look",
    "s": "Only what nobody tried",
    "lead": "One new chat reads the first report and tries only what isn’t in it.",
    "prompts": [
     "second-look"
    ],
    "go": "what it finds is small.",
    "why": [
     "second-look"
    ]
   },
   {
    "id": "decide",
    "t": "Worst first",
    "s": "Mend, list, or let be",
    "lead": "Mend what loses work, gives wrong results or stops people. The rest goes on a list.",
    "prompts": [
     "sort-findings"
    ],
    "go": "nothing serious is left."
   },
   {
    "id": "release",
    "t": "Give it to others",
    "s": "And check the download",
    "lead": "Install it as a stranger would, update from the version before, and read the notes once as somebody who was affected.",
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
  "t": "Research a question",
  "line": "Ask one question, send several agents to different places, and believe only what was opened.",
  "back": [
   [
    "weigh",
    "ask",
    "The question was wrong"
   ]
  ],
  "steps": [
   {
    "id": "ask",
    "t": "One question",
    "s": "And what would change your mind",
    "time": "5 minutes",
    "lead": "Write the question in one sentence, and what you will do differently depending on the answer.",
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
    "s": "Each to another place, none sees the others",
    "lead": "Reading is where several agents at once pay off: one for studies, one for what people do, one for what you did yourself.",
    "claude": "Each gets its own brief, writes its own page, and names every source it opened.",
    "go": "every page has addresses and numbers.",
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
    "s": "How many tests, how big, who says so",
    "lead": "A number from a test beats a famous name. Your own test beats both, for your own case.",
    "go": "each claim has a size and a doubt.",
    "prompts": [
     "weigh"
    ],
    "why": [
     "evidence-order"
    ]
   },
   {
    "id": "test",
    "t": "Try it on your own case",
    "s": "Blind, with the rule written first",
    "lead": "If it matters, test it: the same job done both ways, judged without knowing which is which. Write down what counts as winning before you look.",
    "go": "the result is what you would have accepted either way.",
    "prompts": [
     "blind-test"
    ],
    "why": [
     "own-tests"
    ]
   },
   {
    "id": "decide",
    "t": "One page, one decision",
    "s": "What changes tomorrow",
    "lead": "What was found, how sure, what you do. Then do it.",
    "out": "One small file in `docs/decisions`",
    "go": "something is different now.",
    "prompts": [
     "decision"
    ]
   }
  ]
 },
 {
  "id": "night",
  "icon": "moon",
  "t": "Let it work on its own",
  "line": "Overnight or while you are out. It works when the job, the limits and “done” are written down, and when one place has one writer.",
  "back": [
   [
    "watch",
    "write",
    "It went off the road"
   ]
  ],
  "steps": [
   {
    "id": "write",
    "t": "Write the job down",
    "s": "Goal, done when, limits, when stuck",
    "time": "10 minutes",
    "lead": "The goal, how it can see for itself that it is done, what it must not touch, and what to do when it is stuck: choose the safe way, write it down, go on.",
    "go": "somebody else could judge from it whether it is finished.",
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
    "s": "Only one of them writes",
    "lead": "Several agents may read, search and check, but at most two at a time: more of them empty the usage limit within the hour. Only one writes in the same place.",
    "go": "no two write the same files.",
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
    "s": "Nothing goes out while you sleep",
    "lead": "Work goes on a branch or a copy. Nothing is sent out, published or deleted for good while you sleep.",
    "go": "the worst that can happen is that you throw it away.",
    "why": [
     "branches"
    ]
   },
   {
    "id": "watch",
    "t": "Let it check itself",
    "s": "And start itself again",
    "lead": "Tests, pictures, counts: something outside its own opinion after every step, and one line in `NOW.md`. An hourly timer goes on with the work when a usage limit or an error has stopped it.",
    "go": "the notes say where it is at any time.",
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
    "t": "The morning page",
    "s": "What is done, what is yours to decide",
    "lead": "One short page: what works now and where to look, what didn’t, what you have to decide, with a recommendation for each.",
    "go": "you know in two minutes where things stand.",
    "prompts": [
     "morning"
    ]
   }
  ]
 },
 {
  "id": "hand",
  "icon": "send",
  "t": "Carry on tomorrow",
  "line": "To a new chat, another computer, or you in two weeks. A short page in the project beats a long talk that nobody can read.",
  "back": [
   [
    "try",
    "page",
    "It asked something"
   ]
  ],
  "steps": [
   {
    "id": "stop",
    "t": "Stop at a good place",
    "s": "Saved, working, tests green",
    "lead": "Hand over something that works, even if it is less. Half a change is hard to pick up.",
    "go": "it runs and is saved.",
    "why": [
     "fresh-session"
    ]
   },
   {
    "id": "page",
    "t": "Write one page",
    "s": "What is true, what comes next, what not",
    "lead": "Where it stands, the next three things, what was tried and didn’t work, what must not be touched, and those of your own words that matter.",
    "out": "`NOW.md`, replaced each time, never grown",
    "go": "it is under a page.",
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
    "t": "Who does what",
    "s": "Two computers, two parts",
    "lead": "Each computer or chat has its own branch and its own part. The shared list says who has what.",
    "go": "nobody writes where another writes.",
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
    "t": "Try the page on a new chat",
    "s": "It reads only the page",
    "lead": "A new chat reads the page and says what it would do first. If that is wrong, the page is wrong.",
    "go": "its first step is the right one.",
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
