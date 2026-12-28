PB.examples = [
 {
  "id": "plant-log",
  "kind": "story",
  "t": "Plant Log, start to finish",
  "line": "An app that says every morning which of 31 plants need water. Claude made all of it, in new chats, from six prompts of this site and three plain sentences. The one thing a person did was pick the look.",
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
    "t": "Three looks, and a pick",
    "sent": {
     "prompt": "three"
    },
    "back": "Three chats that knew nothing of each other got the same texts and the same photographs of real apps. One was picked: “the numbers are like an actual dashboard”.",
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
    "t": "Say what it is",
    "sent": {
     "prompt": "interview",
     "with": "an app called Plant Log that tells me every morning which of my plants need water"
    },
    "back": "Ten questions in one list, each with the answer Claude thought likely. One that is easy to forget: what happens to the four resting plants in March?",
    "foot": "under a minute, $0.17"
   },
   {
    "t": "Say yes",
    "sent": {
     "own": "yes to all of that, the way you would do it"
    },
    "back": "One page: what it is, what it must never do (lose a watering, leave a thirsty plant off the list without saying so), and a day to decide. It is a go if it was opened on 12 of 14 mornings and no plant was watered more than a day late.",
    "foot": "under a minute, $0.07"
   },
   {
    "t": "The first version",
    "sent": {
     "own": "yes to all of that. it's only for me, on the laptop in the kitchen, half a minute in the morning. my 31 plants are in plants.csv. it should open with a double click, nothing to install, one simple page"
    },
    "back": "The whole app, in the picked look. And one honest sentence: “Your waterings are kept in the browser, not in a file as we agreed.” So there is a button Save a copy, and the app reminds you of it.",
    "pic": "plant-first.jpg",
    "alt": "The first version, after five minutes.",
    "foot": "4 minutes, $1.22"
   },
   {
    "t": "Keep every version",
    "sent": {
     "prompt": "keep-versions"
    },
    "back": "Git was set up and the first version saved, with a list of what stays out: keys, passwords, pictures, copies of your data.",
    "foot": "under a minute, $0.22"
   },
   {
    "t": "One way that really works",
    "sent": {
     "prompt": "slice",
     "with": "open it, press Water on the big monstera and see it leave today's list; open a plant; add one; and tomorrow everything is still there"
    },
    "back": "Claude built that way and wrote a test that goes along it. The new version passes all 28 checks, the first one fails 7.",
    "foot": "8 minutes, $1.81"
   },
   {
    "t": "Use it and show me",
    "sent": {
     "prompt": "press-it",
     "with": "see what needs water today, water it, and add a new plant"
    },
    "back": "It pressed every button and found three things that can cost you something, in what it had just built itself. The first: a double click on Water waters the next plant as well.",
    "foot": "6 minutes, $0.89"
   },
   {
    "t": "A stranger uses it",
    "sent": {
     "prompt": "fresh-eyes",
     "with": "one person with 31 house plants, who opens it every morning on the laptop in the kitchen"
    },
    "back": "A new chat went through 66 mornings by moving the clock, and compared each list with its own sums: all right. Then it was careless. A date typed as 12/25/26 was saved in the year 26, and Remove took a plant away without asking.",
    "foot": "8 minutes, $1.83"
   },
   {
    "t": "Fix what hurts",
    "sent": {
     "own": "somebody new tried the app, their report is report.md. fix what loses something or isnt true, and what made them stop. the small stuff goes on a list for later. then show me it works"
    },
    "back": "The nine worst are mended. Checks were made from the report. The old version failed 37 of 38; the new one passes all 47 there are now. The small things went on a list for later.",
    "pic": "plant-today.jpg",
    "alt": "Plant Log, finished: what wants water today, and what comes later this week.",
    "foot": "10 minutes, $2.00"
   }
  ],
  "means": {
   "t": "What to take from it",
   "l": [
    "Half of the time went into finding what was wrong and mending it. The first version had looked finished.",
    "Three of the messages are plain sentences. That is enough: [Does a better prompt help?](#/examples/wording)",
    "Nobody had asked whether it is safe. A security check afterwards found one hole: a saved copy that somebody had tampered with could run code when you opened it. Ask for it before others use your app: [Try to break in](#/prompts/find-holes)",
    "It isn't done yet. Two plants can have the same name, only Chrome was tried, and nobody has lived with it for two weeks. A person has to do that.",
    "Your turn: [Build a new app](#/flow/build)."
   ]
  }
 },
 {
  "id": "ways",
  "kind": "test",
  "found": "Photographs of real apps help: six of the seven pages arjunkai picked were made with them.",
  "t": "One request, five ways",
  "line": "Does it help to show Claude something, or does it do better alone? Seven apps, asked for in up to five ways: one sentence; plain, with the real texts; plus directions in words; plus photographs of real apps; and all of it together. Every page was made by a new chat that knew nothing else. arjunkai chose without knowing how each was made.",
  "strips": [
   {
    "id": "shed",
    "t": "Shed, for a library that lends tools",
    "start": 3,
    "shots": [
     {
      "pic": "way-tools-Z.jpg",
      "when": "the AI judges’ pick",
      "name": "One sentence",
      "l": "What the app is and for whom, and “make it look really good”. No content."
     },
     {
      "pic": "way-tools-P.jpg",
      "name": "Plain",
      "l": "The same wish, with every word and number that stands on the pages."
     },
     {
      "pic": "way-tools-D.jpg",
      "name": "Directions in words",
      "l": "Plain, and eight lines about how good tools look."
     },
     {
      "pic": "way-tools-R.jpg",
      "when": "arjunkai’s pick",
      "name": "Photographs",
      "l": "Plain, and five photographs of real products arjunkai had pointed at."
     },
     {
      "pic": "way-tools-N.jpg",
      "name": "All of it",
      "l": "Photographs, directions and a page of measured numbers."
     }
    ]
   },
   {
    "id": "kettle",
    "t": "Kettle, for somebody who brews at home",
    "start": 3,
    "shots": [
     {
      "pic": "way-brew-Z.jpg",
      "when": "the AI judges’ pick",
      "name": "One sentence",
      "l": "What the app is and for whom, and “make it look really good”. No content."
     },
     {
      "pic": "way-brew-P.jpg",
      "name": "Plain",
      "l": "The same wish, with every word and number that stands on the pages."
     },
     {
      "pic": "way-brew-D.jpg",
      "name": "Directions in words",
      "l": "Plain, and eight lines about how good tools look."
     },
     {
      "pic": "way-brew-R.jpg",
      "when": "arjunkai’s pick",
      "name": "Photographs",
      "l": "Plain, and five photographs of real products arjunkai had pointed at."
     },
     {
      "pic": "way-brew-N.jpg",
      "name": "All of it",
      "l": "Photographs, directions and a page of measured numbers."
     }
    ]
   }
  ],
  "bars": [
   {
    "t": "arjunkai’s picks, seven apps",
    "max": 7,
    "rows": [
     [
      "Photographs",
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
    "l": "Six of seven had photographs of real products to look at. A page cost $1.49 with them and $1.37 without. [What that means](#/research/refs-test)"
   },
   {
    "t": "What AI judges put first, 21 times",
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
      "Photographs",
      0,
      "gold"
     ],
     [
      "Directions in words",
      0,
      ""
     ]
    ],
    "l": "They never once agreed with arjunkai. So an AI may say whether a page is broken. Whether it is good, you say. [Why](#/research/judges-wrong)"
   }
  ]
 },
 {
  "id": "wording",
  "kind": "test",
  "found": "No. What was typed fast did as well as a perfect prompt.",
  "t": "Does a better prompt help?",
  "line": "arjunkai types fast, with mistakes. Would Claude do better if a program turned that into a perfect prompt first, in every chat, by itself? Seven small apps, 60 chats, and hidden checks that Claude knew nothing about.",
  "said": {
   "t": "One of the jobs, asked for in two ways",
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
    "t": "Hidden checks passed, of 100",
    "max": 100,
    "rows": [
     [
      "As typed",
      100,
      "gold"
     ],
     [
      "With a card for the kind of job",
      100,
      ""
     ],
     [
      "With a list of cards to choose from",
      100,
      ""
     ],
     [
      "Rewritten into a full prompt first",
      100,
      ""
     ]
    ],
    "l": "Five small jobs in 48 chats: something broken, something to change, a wrong number, something to delete, and “is it ready for others?”. The rewrite cost 24% more and brought nothing."
   },
   {
    "t": "Eight wishes in a row, in one chat",
    "max": 100,
    "rows": [
     [
      "As typed",
      100,
      "gold"
     ],
     [
      "With the list of cards",
      99.5,
      ""
     ],
     [
      "A careless answer, to compare",
      31,
      ""
     ]
    ],
    "l": "Twelve chats, 35 checks after the last wish. This is closest to how one really works: each wish touches what an earlier one built, and one of them takes something back. The careless answer was made to see whether the checks notice."
   }
  ],
  "means": {
   "t": "What it means",
   "l": [
    "The program was left out. Something small: just say it, in your own words.",
    "A ready-made prompt pays where it adds a wish you would have forgotten: [a copy of your data](#/prompts/data-copy-p), [a cap on the bill](#/prompts/cap-bills), [somebody fresh who tries to break in](#/prompts/find-holes).",
    "It says nothing about looks. There, photographs of real products made the difference: see [One request, five ways](#/examples/ways).",
    "All of this with Opus 5.6, on small apps, and with [a page of notes](#/know/me) on how arjunkai works. What such a page costs was tested as well: [2.3 times as much for small wishes, until two lines were changed](#/research/page-cost)."
   ]
  }
 },
 {
  "id": "skill",
  "kind": "test",
  "found": "Yes: twice as many new serious faults, for 1.4 times the price.",
  "t": "Does a checking skill help?",
  "line": "“Other people will start using this app tomorrow. Find out what is wrong with it.” The same job for plain Claude and for Claude with the skill production-pass: each a first check and a fresh second look, on Idea Tryouts as it was on 25 December.",
  "bars": [
   {
    "t": "New faults that were true and serious",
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
    "l": "Work lost, something untrue on the screen, or a dead end. Everything that was reported was tried again in a fresh copy, by somebody who didn’t know where it came from. One finding on each side wasn’t true."
   },
   {
    "t": "Of 46 faults that were known already",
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
    "l": "Titles that change with what happens, parts that jump while something runs, a large empty gap, a button nobody needs, an odd sentence. [Only you see those](#/research/own-eye)."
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
    "l": "At list prices. Both ran on a subscription."
   }
  ],
  "means": {
   "t": "What it means",
   "l": [
    "Before others rely on your app, a checking skill is worth it. arjunkai’s is free: [production-pass](https://github.com/arjunkai/production-pass). Without it, [this prompt](#/prompts/fresh-eyes) and [a second look](#/prompts/second-look) do about half of it.",
    "Then use the app yourself for ten minutes. No check replaces that.",
    "It is one app, and the skill had partly grown up on it. For looks, design skills did no better than none in four tests by others: [what they found](#/research/rulebook)."
   ]
  }
 },
 {
  "id": "idea-tryouts",
  "t": "Idea Tryouts, the look",
  "line": "[Idea Tryouts](https://github.com/arjunkai/idea-tryouts) is a small town of AIs that write ideas and grade each other’s. What was planned was built once. The look, which the plan left open, was built seven times in 30 days. What ended it was an evening with real apps.",
  "strip": {
   "t": "One page, from 16 to 25 December",
   "shots": [
    {
     "pic": "look-1.jpg",
     "when": "16 December",
     "name": "Black, white and one gold",
     "l": "Look three of seven. The first had been called bulky after 41 minutes; the second lasted one night."
    },
    {
     "pic": "look-2.jpg",
     "when": "24 December, 1:21",
     "name": "The same, polished",
     "said": "the spacing just looks weird here",
     "l": "Eight days and about 270 changes later. Every number was right and it was still the same kind of page."
    },
    {
     "pic": "look-3.jpg",
     "when": "24 December, 19:32",
     "name": "Fewer pages",
     "l": "arjunkai picked this one from drawings. Built in an hour, and too bare. Its six pages stayed."
    },
    {
     "pic": "look-4.jpg",
     "when": "25 December, 19:13",
     "name": "Town and faces",
     "said": "I’m fine with another redesign",
     "l": "Six whole looks had been drawn and tried first. It was liked, and it was still not the one."
    },
    {
     "pic": "look-5.jpg",
     "when": "25 December, night",
     "name": "After real dashboards",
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
    "beforeT": "24 December",
    "afterT": "Now",
    "l": "A round. Before, everything had the same weight. Now the page says what came out."
   }
  ],
  "bars": [
   {
    "t": "Of every 100 lines written, this many were taken out again",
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
    "l": "What the plan described was built once. What it left open was built again and again. [Why the look comes first](#/research/looks-first)"
   }
  ]
 },
 {
  "id": "strangers",
  "t": "Idea Tryouts, first strangers",
  "line": "For 26 days only arjunkai, and Claude who built it, had used Idea Tryouts. Then four AI people used it for hours, on a day when all 1,203 tests passed.",
  "bars": [
   {
    "t": "Who met the 69 problems of 22 December",
    "max": 69,
    "rows": [
     [
      "AI people using it",
      59,
      "gold"
     ],
     [
      "The checking skill",
      37,
      ""
     ],
     [
      "arjunkai, until then",
      3,
      ""
     ],
     [
      "The app’s own tests",
      0,
      ""
     ]
    ],
    "l": "Several met the same ones. Five of the 69 lost work or spoiled it. The day before, 16 of 18 pages had been marked “production standard” by whoever built them. [Why strangers come early](#/research/stranger-early)"
   },
   {
    "t": "Then lists were made from the code and tried line by line",
    "max": 477,
    "rows": [
     [
      "Promises on screen",
      180,
      "",
      "24 were not true"
     ],
     [
      "Kinds of figure",
      184,
      "",
      "21 were wrong"
     ],
     [
      "Dates",
      55,
      "",
      "21 went wrong"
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
      "19 could only say no"
     ]
    ],
    "l": "About 90 faults more, in an app whose tests all passed."
   }
  ],
  "time": {
   "t": "What it cost and what it brought",
   "l": [
    [
     "22 December",
     "Four AI people use it for hours",
     "69 problems, and about 70 smaller ones.",
     true
    ],
    [
     "23 December",
     "Nearly all are mended",
     "Four new ones open an empty town, and all four take it for a game. About 20 minutes each.",
     false
    ],
    [
     "23 December",
     "“For fun” goes",
     "arjunkai had asked four times. Coins, pay and raises go with it: 2,044 lines.",
     true
    ],
    [
     "25 December",
     "Two checks of the new look",
     "46 faults, 18 of which lose work or say something false. Some had worked before.",
     false
    ],
    [
     "25 December",
     "arjunkai, ten minutes",
     "About 15 things nobody had seen in all that time.",
     true
    ]
   ]
  }
 },
 {
  "id": "wormscore",
  "t": "wormscore, the checks",
  "line": "[wormscore](https://wormscore.org) is a tool for scoring microscope images without knowing which is which. 65 releases in 68 days. Its sums hold: every formula was checked against something outside the app. What went wrong sat between the steps.",
  "bars": [
   {
    "t": "How the 98 serious faults were found",
    "max": 45,
    "rows": [
     [
      "Fresh eyes on the code",
      45,
      "gold"
     ],
     [
      "A whole job, to the last result",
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
    "l": "There were 1,578 tests, and on 24 December the report said that 100% of the buttons were covered. Tests keep old faults from coming back. They did not find these. [Why the whole way](#/research/whole-way)"
   },
   {
    "t": "Where the serious ones sat",
    "max": 29,
    "rows": [
     [
      "A microscope’s file read wrongly",
      29,
      ""
     ],
     [
      "Something changed after a later step had used it",
      28,
      "gold"
     ],
     [
      "The answer hinted at, or late work not marked",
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
      "A step that ended half done",
      7,
      ""
     ],
     [
      "Installing, and the screen",
      3,
      ""
     ]
    ],
    "l": "Since then: after every step change something, then go to the end and read the results."
   }
  ],
  "time": {
   "t": "Four moments that taught the most",
   "l": [
    [
     "8 to 18 November",
     "Nothing goes out",
     "42 versions are made and kept back while fresh sessions go over them. About 40 faults are mended before anybody could download them.",
     true
    ],
    [
     "24 December",
     "A new tool, public 2 hours after its first line",
     "Its numbers had been checked, but nobody had taken it to the last step. There it stopped every project that used it, for 23 hours.",
     false
    ],
    [
     "25 December",
     "Two checks in one evening",
     "The first finds 14. A second, fresh one that tries only what the first did not finds 19 more.",
     true
    ],
    [
     "25 December, 22:33",
     "1.30.1 goes out",
     "Four of the worst are mended the same day. The new parts wait a night from now on.",
     true
    ]
   ]
  }
 }
];
