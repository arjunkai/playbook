PB.examples = [
 {
  "id": "plant-log",
  "kind": "story",
  "t": "Plant Log: built in 49 minutes",
  "line": "This app tells you every morning which of 31 plants need water. Claude built all of it in new chats, from six prompts on this site and three plain sentences. The only thing a person did was pick the design.",
  "sums": [
   [
    "49 min",
    "of work for Claude Opus 5.6"
   ],
   [
    "9",
    "messages, 6 of them from this site"
   ],
   [
    "$12.19",
    "at list prices"
   ]
  ],
  "open": [
   "Try the app",
   "examples/plant-log/Plant%20Log.html",
   "It opens in a new tab. What you press stays in your browser."
  ],
  "steps": [
   {
    "t": "Three designs to pick from",
    "sent": {
     "prompt": "three"
    },
    "back": "Here the design came first, although the guide has you describe the app before that. Three separate chats got the same text and the same photos of real apps. One was picked: “the numbers are like an actual dashboard”.",
    "pics": [
     [
      "plant-a.jpg",
      "A, picked"
     ],
     [
      "plant-b.jpg",
      "B"
     ],
     [
      "plant-c.jpg",
      "C"
     ]
    ],
    "foot": "11 minutes, $3.98, two at a time"
   },
   {
    "t": "Describe the app",
    "sent": {
     "prompt": "interview",
     "with": "an app called Plant Log that tells me every morning which of my plants need water"
    },
    "back": "Claude asked ten questions in one list and suggested an answer to each. One of them is easy to forget: what happens to the four resting plants in March?",
    "foot": "under a minute, $0.17"
   },
   {
    "t": "Say yes to the plan",
    "sent": {
     "own": "yes to all of that, the way you would do it"
    },
    "back": "The result was one page: what the app is, what it must never do (lose a watering, or leave a thirsty plant off the list without saying so), and a day to decide. It’s a success if it was opened on 12 of 14 mornings and no plant was watered more than a day late.",
    "foot": "under a minute, $0.07"
   },
   {
    "t": "The first version",
    "sent": {
     "own": "yes to all of that. it's only for me, on the laptop in the kitchen, half a minute in the morning. my 31 plants are in plants.csv. it should open with a double click, nothing to install, one simple page"
    },
    "back": "Claude built the whole app with the design that was picked. It was also honest about one thing: “Your waterings are kept in the browser, not in a file as we agreed.” So there’s a Save a copy button, and the app reminds you to use it.",
    "pic": "plant-first.jpg",
    "alt": "The first version.",
    "foot": "4 minutes, $1.22"
   },
   {
    "t": "Save every version",
    "sent": {
     "prompt": "keep-versions"
    },
    "back": "Claude set up Git and saved the first version, with a list of what stays out: keys, passwords, pictures and copies of your data.",
    "foot": "under a minute, $0.22"
   },
   {
    "t": "Finish the main feature",
    "sent": {
     "prompt": "slice",
     "with": "open it, press Water on the big monstera and see it leave today's list; open a plant; add one; and tomorrow everything is still there"
    },
    "back": "Claude finished the main feature and wrote a test that runs through it. The new version passes all 28 checks. The first one fails 7.",
    "foot": "8 minutes, $1.81"
   },
   {
    "t": "Click through it",
    "sent": {
     "prompt": "press-it",
     "with": "see what needs water today, water it, and add a new plant"
    },
    "back": "Claude clicked every button and found three problems that could cost you something, all in what it had just built. One of them: a double click on Water also waters the next plant.",
    "foot": "6 minutes, $0.89"
   },
   {
    "t": "Test it like a stranger",
    "sent": {
     "prompt": "fresh-eyes",
     "with": "one person with 31 house plants, who opens it every morning on the laptop in the kitchen"
    },
    "back": "A new chat went through 66 mornings by changing the clock and checked each list against its own math. All of them were right. Then it was careless on purpose. A date typed as 12/25/26 was saved in the year 26, and Remove deleted a plant without asking.",
    "foot": "8 minutes, $1.83"
   },
   {
    "t": "Fix the worst problems",
    "sent": {
     "own": "somebody new tried the app, their report is report.md. fix what loses something or isnt true, and what made them stop. the small stuff goes on a list for later. then show me it works"
    },
    "back": "The nine worst problems are fixed. Claude turned the report into checks: the old version failed 37 of 38, and the new one passes all 47 there are now. The small things went on a list for later.",
    "pic": "plant-today.jpg",
    "alt": "Plant Log, finished: what needs water today, and what’s coming up later this week.",
    "foot": "10 minutes, $2.00"
   }
  ],
  "means": {
   "t": "What you can learn from it",
   "l": [
    "Half of the time went into finding and fixing problems, even though the first version had looked finished.",
    "Three of the messages are plain sentences, and that’s enough: [Does a better prompt help?](#/examples/wording)",
    "Nobody had asked whether it was secure. A security check afterwards found one hole: a saved copy that someone had tampered with could run code when you opened it. Ask for that check before other people use your app: [Try to break in](#/prompts/find-holes)",
    "It isn’t done yet. Two plants can have the same name, it was only tested in Chrome, and nobody has used it for two weeks. A person has to do that.",
    "Your turn: [Build a new app](#/flow/build)."
   ]
  }
 },
 {
  "id": "ways",
  "kind": "test",
  "found": "Yes. Six of the seven pages arjunkai picked were made with photos of real apps.",
  "t": "Do pictures of real apps help?",
  "line": "Does Claude design better when you show it something? Seven apps were requested in up to five ways: one sentence; plain, with the real text; plus directions in words; plus photos of real apps; and all of it together. A new chat made each page. arjunkai picked without knowing how each one was made.",
  "strips": [
   {
    "id": "shed",
    "t": "Shed, an app for a library that lends tools",
    "start": 3,
    "shots": [
     {
      "pic": "way-tools-Z.jpg",
      "when": "the AI judges’ pick",
      "name": "One sentence",
      "l": "What the app is and who it’s for, plus “make it look really good”. No real text."
     },
     {
      "pic": "way-tools-P.jpg",
      "name": "Plain",
      "l": "The same request, with every word and number on the pages."
     },
     {
      "pic": "way-tools-D.jpg",
      "name": "Directions in words",
      "l": "Plain, plus eight lines about what good tools look like."
     },
     {
      "pic": "way-tools-R.jpg",
      "when": "arjunkai’s pick",
      "name": "Photos",
      "l": "Plain, plus five photos of real apps arjunkai had pointed at."
     },
     {
      "pic": "way-tools-N.jpg",
      "name": "All of it",
      "l": "Photos, directions and a page of measured numbers."
     }
    ]
   },
   {
    "id": "kettle",
    "t": "Kettle, an app for people who brew at home",
    "start": 3,
    "shots": [
     {
      "pic": "way-brew-Z.jpg",
      "when": "the AI judges’ pick",
      "name": "One sentence",
      "l": "What the app is and who it’s for, plus “make it look really good”. No real text."
     },
     {
      "pic": "way-brew-P.jpg",
      "name": "Plain",
      "l": "The same request, with every word and number on the pages."
     },
     {
      "pic": "way-brew-D.jpg",
      "name": "Directions in words",
      "l": "Plain, plus eight lines about what good tools look like."
     },
     {
      "pic": "way-brew-R.jpg",
      "when": "arjunkai’s pick",
      "name": "Photos",
      "l": "Plain, plus five photos of real apps arjunkai had pointed at."
     },
     {
      "pic": "way-brew-N.jpg",
      "name": "All of it",
      "l": "Photos, directions and a page of measured numbers."
     }
    ]
   }
  ],
  "bars": [
   {
    "t": "What arjunkai picked, out of seven apps",
    "max": 7,
    "rows": [
     [
      "Photos",
      4,
      "gold"
     ],
     [
      "All of it",
      2,
      ""
     ],
     [
      "Directions in words",
      1,
      ""
     ],
     [
      "Plain",
      0,
      ""
     ],
     [
      "One sentence",
      0,
      ""
     ]
    ],
    "l": "Six of the seven picks had photos of real apps to go by. A page cost $1.49 with them and $1.37 without. [What that means](#/research/refs-test)"
   },
   {
    "t": "What AI judges picked, out of 21 tries",
    "max": 21,
    "rows": [
     [
      "One sentence",
      17,
      ""
     ],
     [
      "Plain",
      3,
      ""
     ],
     [
      "All of it",
      1,
      ""
     ],
     [
      "Photos",
      0,
      "gold"
     ],
     [
      "Directions in words",
      0,
      ""
     ]
    ],
    "l": "They never agreed with arjunkai. An AI can tell you whether a page is broken, but whether it looks good is up to you. [Why](#/research/judges-wrong)"
   }
  ]
 },
 {
  "id": "wording",
  "kind": "test",
  "found": "No. Quickly typed requests did just as well as perfect prompts.",
  "t": "Does a better prompt help?",
  "line": "arjunkai types fast and makes typos. Would Claude do better if a program turned every message into a perfect prompt first? The test had seven small apps, 60 chats and hidden checks that Claude knew nothing about.",
  "said": {
   "t": "The same job, asked for in two ways",
   "l": [
    [
     "As typed",
     "11 words",
     "my boss says the total for november is wrong can u check",
     "12 of 12 checks passed"
    ],
    [
     "Rewritten by a second AI first",
     "292 words",
     "My boss says the total for November is wrong. Please check whether it is, and find out why.\n\nFirst read the README and the code, and find out where entries are saved, where the total is made, and every place that shows or exports it. If my real entries aren't within your reach, tell me exactly how to get them to you; don't judge from made-up data. If there is more than one November or more than one kind of total, say which you checked.\n\nWork November out yourself from the raw entries, with separate code, not the app's own functions. Compare it with what the running app shows and with the exported file. Then do the same for every other month and any other totals.\n\nLook closely at: entries on the first and last day of the month, entries around midnight, the same month in another year, duplicates, empty or zero entries, numbers typed in an unusual way, deleted entries, and rounding.\n\nIf the app is wrong, say the cause in one plain sentence, then fix it as small as possible in the one place where the total is made. Check again in the running app, after a reload, and in the export.\n\nDon't change, add or delete any of my entries. If an entry itself looks wrong, show me which one and ask. What I saved before must still open, and everything else stays as it is.\n\nIf the total turns out to be right, say so, change nothing, and show me how it adds up so I can show my boss.\n\nAt the end tell me, in plain words: the old number and the right one, why it was wrong, which other numbers change, and what you couldn't check.",
     "12 of 12 checks passed"
    ]
   ]
  },
  "bars": [
   {
    "t": "Hidden checks passed, out of 100",
    "max": 100,
    "rows": [
     [
      "As typed",
      100,
      "gold"
     ],
     [
      "With instructions for that kind of job",
      100,
      ""
     ],
     [
      "With a list of instructions to choose from",
      100,
      ""
     ],
     [
      "Rewritten into a full prompt first",
      100,
      ""
     ]
    ],
    "l": "Five small jobs in 48 chats: something broken, something to change, a wrong number, something to delete, and “is it ready for other people?”. Rewriting cost 24% more and didn’t help."
   },
   {
    "t": "Eight requests in a row, in one chat",
    "max": 100,
    "rows": [
     [
      "As typed",
      100,
      "gold"
     ],
     [
      "With the list of instructions",
      99.5,
      ""
     ],
     [
      "A careless answer, for comparison",
      31,
      ""
     ]
    ],
    "l": "Twelve chats, with 35 checks after the last request. This is closest to real work: each request builds on an earlier one, and one of them takes something back. The careless answer was made to see if the checks would notice."
   }
  ],
  "means": {
   "t": "What it means",
   "l": [
    "So the program was never added. For something small, just say it in your own words.",
    "A ready-made prompt helps when it adds something you would have forgotten: [a backup of your data](#/prompts/data-copy-p), [a spending limit](#/prompts/cap-bills), or [a new chat that tries to break in](#/prompts/find-holes).",
    "This test says nothing about design. There, photos of real apps made the difference: [Do pictures of real apps help?](#/examples/ways)",
    "All of this was done with Opus 5.6 on small apps, and with [a page of notes](#/know/me) about how arjunkai works. The cost of that page was tested too: [2.3 times as much for small requests, until two lines were changed](#/research/page-cost)."
   ]
  }
 },
 {
  "id": "skill",
  "kind": "test",
  "found": "In a large app, yes: it found twice as many new serious bugs. In a small one, barely.",
  "t": "Does a checking skill help?",
  "line": "“Other people will start using this app tomorrow. Find out what is wrong with it.” Plain Claude and Claude with the production-pass skill both got this job. Each did a first check and then a second one in a new chat, on Idea Tryouts as it was on December 25.",
  "bars": [
   {
    "t": "New serious bugs that turned out to be real",
    "max": 10,
    "rows": [
     [
      "Plain Claude",
      5,
      ""
     ],
     [
      "With the skill",
      10,
      "gold"
     ]
    ],
    "l": "Serious means lost work, something untrue on the screen, or a dead end. Someone who didn’t know where a report came from tried every one again in a new copy. One report on each side was wrong."
   },
   {
    "t": "Of 46 bugs that were already known",
    "max": 46,
    "rows": [
     [
      "Plain Claude",
      11,
      ""
     ],
     [
      "With the skill",
      14,
      "gold"
     ]
    ],
    "l": "Both missed most of them. No single check finds everything."
   },
   {
    "t": "Of the 15 things arjunkai had noticed in ten minutes",
    "max": 15,
    "rows": [
     [
      "Plain Claude",
      0,
      ""
     ],
     [
      "With the skill",
      0,
      ""
     ]
    ],
    "l": "Titles that change, parts that jump while something is running, a big empty gap, a button nobody needs, an odd sentence. [Only you notice those](#/research/own-eye)."
   },
   {
    "t": "What it cost, in dollars",
    "max": 20.48,
    "rows": [
     [
      "Plain Claude",
      14.47,
      "",
      "85 minutes"
     ],
     [
      "With the skill",
      20.48,
      "gold",
      "121 minutes"
     ]
    ],
    "l": "At list prices. Both actually ran on a subscription."
   },
   {
    "t": "Two days later, in a small app: other serious bugs",
    "max": 14,
    "rows": [
     [
      "Plain Claude",
      10,
      "",
      "$2.97"
     ],
     [
      "The prompts here",
      12,
      "",
      "$6.78"
     ],
     [
      "With the skill",
      14,
      "gold",
      "$6.29"
     ]
    ],
    "l": "A booking calendar with 13 screens, made for the test with 30 hidden bugs. All three found 29 of those. The rule set beforehand: the skill had to find at least 1.5 times as many as the prompts here to be worth it. It found 1.17 times as many."
   }
  ],
  "means": {
   "t": "What it means",
   "l": [
    "For most apps, [this prompt](#/prompts/fresh-eyes) and [a second one](#/prompts/second-look) are enough. For a large app that other people rely on, a checking skill is worth it. arjunkai’s is free: [production-pass](https://github.com/arjunkai/production-pass).",
    "After that, use the app yourself for ten minutes. No check replaces that.",
    "This was only two apps, and the skill was partly developed on both. For looks, most design skills didn’t help in other people’s tests: [what they found](#/research/rulebook)."
   ]
  }
 },
 {
  "id": "idea-tryouts",
  "t": "Idea Tryouts: 7 designs in 30 days",
  "line": "[Idea Tryouts](https://github.com/arjunkai/idea-tryouts) is a small town of AIs that write ideas and grade each other’s. Everything in the plan was built once. The plan didn’t cover the design, and that was redone seven times in 30 days, until one evening spent looking at real apps.",
  "strip": {
   "t": "The same page from December 16 to 25",
   "shots": [
    {
     "pic": "look-1.jpg",
     "when": "December 16",
     "name": "Black, white and gold",
     "l": "Design three of seven. The first was called bulky after 41 minutes, and the second lasted one night."
    },
    {
     "pic": "look-2.jpg",
     "when": "December 24, 1:21 AM",
     "name": "The same design, polished",
     "said": "the spacing just looks weird here",
     "l": "Eight days and about 270 changes later. Every number was right, and it was still the same kind of page."
    },
    {
     "pic": "look-3.jpg",
     "when": "December 24, 7:32 PM",
     "name": "Fewer pages",
     "l": "arjunkai picked this one from sketches. It took an hour to build and turned out too bare, but its six pages stayed."
    },
    {
     "pic": "look-4.jpg",
     "when": "December 25, 7:13 PM",
     "name": "Town and faces",
     "said": "I’m fine with another redesign",
     "l": "Six complete designs were drawn and tested first. arjunkai liked this one, but it still wasn’t right."
    },
    {
     "pic": "look-5.jpg",
     "when": "December 25, night",
     "name": "After looking at real dashboards",
     "said": "the best design I’ve ever seen",
     "l": "The page of a finished round today. About 35 real products were opened, photographed and measured. arjunkai pointed at one. It took 35 minutes."
    }
   ]
  },
  "pairs": [
   {
    "before": "ac-round-1.jpg",
    "after": "ac-round-2.jpg",
    "beforeAlt": "The page of a round before",
    "afterAlt": "The page of a round after",
    "beforeT": "December 24",
    "afterT": "Now",
    "l": "A round. Everything used to look equally important. Now the page starts with the result."
   }
  ],
  "bars": [
   {
    "t": "Out of every 100 lines written, how many were deleted again",
    "max": 50,
    "rows": [
     [
      "Server",
      7,
      ""
     ],
     [
      "Shared rules",
      8,
      ""
     ],
     [
      "Phone page",
      13,
      ""
     ],
     [
      "3D town",
      25,
      ""
     ],
     [
      "Dashboard",
      45,
      "gold"
     ]
    ],
    "l": "What the plan described was built once. What it left open was built over and over. [Why the design comes first](#/research/looks-first)"
   }
  ]
 },
 {
  "id": "strangers",
  "t": "Idea Tryouts: 69 problems in one day",
  "line": "For 26 days, only arjunkai and Claude, who built it, had used Idea Tryouts. Then four AI testers used it for hours, on a day when all 1,203 tests passed.",
  "bars": [
   {
    "t": "Who found the 69 problems on December 22",
    "max": 69,
    "rows": [
     [
      "AI testers using the app",
      59,
      "gold"
     ],
     [
      "The checking skill",
      37,
      ""
     ],
     [
      "arjunkai, before that",
      3,
      ""
     ],
     [
      "The app’s own tests",
      0,
      ""
     ]
    ],
    "l": "Some problems were found by more than one of them. Five of the 69 lost or ruined work. The day before, 16 of 18 pages had been marked “production standard” by whoever built them. [Why to test with strangers early](#/research/stranger-early)"
   },
   {
    "t": "Then everything the app shows was listed and checked",
    "max": 477,
    "rows": [
     [
      "Promises on screen",
      180,
      "",
      "24 were not true"
     ],
     [
      "Kinds of numbers",
      184,
      "",
      "21 were wrong"
     ],
     [
      "Dates",
      55,
      "",
      "21 were wrong"
     ],
     [
      "Settings",
      50,
      "",
      "7 were wrong"
     ],
     [
      "Buttons",
      477,
      "",
      "19 never worked"
     ]
    ],
    "l": "About 90 more bugs, in an app that passed all its tests."
   }
  ],
  "time": {
   "t": "What it cost and what it found",
   "l": [
    [
     "December 22",
     "Four AI testers use it for hours",
     "They find 69 problems, and about 70 smaller ones.",
     true
    ],
    [
     "December 23",
     "Nearly all of them are fixed",
     "Four new testers open an empty town, and all four think it’s a game. They take about 20 minutes each.",
     false
    ],
    [
     "December 23",
     "“For fun” is removed",
     "arjunkai had asked for that four times. Coins, pay and raises are removed too: 2,044 lines.",
     true
    ],
    [
     "December 25",
     "Two checks of the new design",
     "They find 46 bugs. 18 of them lose work or show something false, and some of those things had worked before.",
     false
    ],
    [
     "December 25",
     "arjunkai looks for ten minutes",
     "And finds about 15 things nobody had noticed in all that time.",
     true
    ]
   ]
  }
 },
 {
  "id": "wormscore",
  "t": "wormscore: 98 serious bugs",
  "line": "[wormscore](https://wormscore.org) is a tool for scoring microscope images without knowing which is which. It had 65 releases in 68 days. Its math is right: every formula was checked against something outside the app. The bugs were between the steps.",
  "bars": [
   {
    "t": "How the 98 serious bugs were found",
    "max": 45,
    "rows": [
     [
      "A new chat reading the code",
      45,
      "gold"
     ],
     [
      "Doing a whole job, to the final result",
      23,
      "gold"
     ],
     [
      "Other programs and other readers",
      15,
      ""
     ],
     [
      "Real images",
      3,
      ""
     ],
     [
      "Not written down",
      12,
      ""
     ],
     [
      "Automatic tests",
      0,
      ""
     ]
    ],
    "l": "There were 1,578 tests, and on December 24 the report said 100% of the buttons were covered. Tests keep old bugs from coming back. They didn’t find any of these. [Why to test the whole way](#/research/whole-way)"
   },
   {
    "t": "Where the serious bugs were",
    "max": 29,
    "rows": [
     [
      "A microscope file was read wrong",
      29,
      ""
     ],
     [
      "Something changed after a later step had used it",
      28,
      "gold"
     ],
     [
      "The answer was hinted at, or late work wasn’t marked",
      14,
      ""
     ],
     [
      "Two windows, fast clicks",
      9,
      ""
     ],
     [
      "Measuring and statistics",
      8,
      ""
     ],
     [
      "A step that was only half finished",
      7,
      ""
     ],
     [
      "Installing, and the screen",
      3,
      ""
     ]
    ],
    "l": "Since then, every test changes something after each step, then goes to the end and reads the results."
   }
  ],
  "time": {
   "t": "Four things that happened along the way",
   "l": [
    [
     "November 8 to 18",
     "Nothing is released",
     "42 versions are made and held back while new chats test them. About 40 bugs are fixed before anyone could download them.",
     true
    ],
    [
     "December 24",
     "A new tool goes public 2 hours after its first line of code",
     "Its numbers had been checked, but nobody had used it all the way to the last step. There, it stopped every project that used it, for 23 hours.",
     false
    ],
    [
     "December 25",
     "Two checks in one evening",
     "The first finds 14 bugs. The second, in a new chat that only tries what the first didn’t, finds 19 more.",
     true
    ],
    [
     "December 25, 10:33 PM",
     "1.30.1 is released",
     "Four of the worst bugs are fixed the same day. From now on, new features wait a night before they’re released.",
     true
    ]
   ]
  }
 }
];
