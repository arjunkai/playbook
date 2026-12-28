PB.know = [
 {
  "id": "see-app",
  "group": "Using the AI",
  "title": "Let it see and press your app",
  "when": "The most useful thing you can give it.",
  "lead": "An AI that presses through the running app and mends what it finds comes out 16 to 22 points of 100 better. Left alone it often doesn't even look.",
  "do": [
   "Ask for it: “Use the app yourself, as I would, and show me a picture of each step.”",
   "The Claude desktop app opens what you build in its own Browser pane and checks its changes there. In an editor or a terminal Claude needs the browser extension “Claude in Chrome”.",
   "`/verify` starts the app and tries the last change.",
   "Something looks odd? Paste a picture of it, and ask “What do you see?” before you say what you think."
  ],
  "mistake": "Trying only what is new. What worked before breaks quietly.",
  "prompts": [
   "press-it"
  ],
  "why": [
   "use-it",
   "old-breaks"
  ],
  "also": "browser playwright screenshot test click verify visual"
 },
 {
  "id": "what-you-saw",
  "group": "Using the AI",
  "title": "Say what you saw, not what you think it is",
  "when": "A wrong reason from you often becomes its reason.",
  "lead": "When people named a wrong reason for a fault, the best model objected 86 times in 100, the one below it 46. The other times it went along.",
  "do": [
   "Say what you pressed, what came, and what you expected. Ask for the reason; don't name it.",
   "One sentence helps more than any other: **“Check what I just said against the project before you act.”** With it, at least 96 of 100 wrong reasons were noticed.",
   "“Done” needs proof: a picture, or the command and its answer.",
   "Read the end of its report. What it didn't manage often stands there in one small line."
  ],
  "mistake": "Stating a guess as a fact.",
  "prompts": [
   "bug"
  ],
  "why": [
   "wrong-reason",
   "reports-hide"
  ],
  "also": "bug report cause sycophancy agree wrong confident hallucination"
 },
 {
  "id": "which-model",
  "group": "Using the AI",
  "title": "Which model, and how much thinking",
  "when": "The cheaper one is enough more often than you would think.",
  "table": {
   "head": [
    "When",
    "Take",
    "What was measured"
   ],
   "rows": [
    [
     "Every day, on a small plan or near your limit",
     "Sonnet",
     "As good at building web apps as Opus: 83 against 80 of 100, and 49 against 40 with ten wishes in a row. For a little over half the price."
    ],
    [
     "You have limit to spare, or the job is unclear",
     "Opus, thinking on **medium**, as it starts",
     "Its maker's advice for hard and open jobs. The highest thinking level got 82 instead of 80, for at least two and a half times the price."
    ],
    [
     "You can only show the fault in a picture",
     "The older Opus: `/model claude-opus-5-5`",
     "It mended 70 of 100. Today's Opus 62, Sonnet 50."
    ],
    [
     "It failed twice",
     "First give it a way to check itself. Then more thinking. Then Fable",
     "Fable costs about 40% more than Opus."
    ],
    [
     "Agents that only look for something",
     "“Use Haiku for this”",
     "The manual's own advice. Otherwise they take your chat's model."
    ]
   ]
  },
  "do": [
   "In the Claude app you pick the model at the right end of the row where you type. In a terminal: `/model sonnet`, `/effort high`.",
   "Fewer than four points apart is luck, so don't worry about it.",
   "In a terminal your choice counts for every new chat too. Press `s` in the list to change only this one."
  ],
  "mistake": "Everything on “max”. It empties your limit two to three times as fast and was no better.",
  "why": [
   "models-now",
   "picture-faults"
  ],
  "also": "opus sonnet haiku fable effort thinking ultrathink max price which model best"
 },
 {
  "id": "modes",
  "group": "Using the AI",
  "title": "Plan first, then Auto",
  "when": "Your yes is worth most before the work begins.",
  "lead": "Asked again and again, people just press yes. Of 1,053 testers 14 in 100 stopped a plainly dangerous command, and after fifty questions 5. The automatic check stopped 89.",
  "do": [
   "A large or unclear job: **Plan**. Read which screens change, what gets deleted, and how you will see that it works.",
   "Every day: **Auto**. A second AI looks at the risky steps. Never “Bypass permissions” on your own computer.",
   "What must never happen needs a [lock](#/know/locks). With purposely unclear wishes, Auto let 81 of 100 things through that it should have stopped.",
   "To change it: `Shift+Tab` in a terminal, `Ctrl+Shift+M` in the desktop app."
  ],
  "mistake": "“Yes, and don't ask again” for something like `git push`. Nobody looks at it any more.",
  "prompts": [
   "what-may-it"
  ],
  "why": [
   "yes-tired",
   "auto-gaps",
   "plan-first"
  ],
  "also": "permissions plan mode auto mode accept edits bypass approve safety"
 },
 {
  "id": "stop-early",
  "group": "Using the AI",
  "title": "Stop it early, and go back",
  "when": "Practised people interrupt twice as often as beginners.",
  "do": [
   "Watch the first minute. Wrong way? Press `Esc`. What is done stays.",
   "A remark while it works: type it and press Enter. It reads it on the way.",
   "Take back what it just did: `/rewind`. For anything older: [Go back to a version that worked](#/prompts/go-back).",
   "Corrected twice, and still wrong? Start a new chat with one message that has everything you learned."
  ],
  "mistake": "Taking `/rewind` for a backup. It misses what commands and agents changed.",
  "why": [
   "interrupt",
   "own-undo",
   "one-message"
  ],
  "also": "escape interrupt undo rewind clear correct"
 },
 {
  "id": "todays-manual",
  "group": "Using the AI",
  "title": "Make it read today's manual",
  "when": "Its knowledge ends on a certain day. The parts your app uses go on changing.",
  "lead": "On things that had changed lately, 43 of 100 pieces of its code ran. With the manual in front of it, and a larger model, 66.",
  "do": [
   "Say “look it up first, on the official page”. It doesn't always do that by itself.",
   "You know the page? Paste its address. For a file, type `@` and its name.",
   "Ask for the address and the date, and open it: 3 to 13 of 100 addresses that AIs give never existed."
  ],
  "mistake": "Trusting an address that nobody opened.",
  "prompts": [
   "read-manual"
  ],
  "why": [
   "old-knowledge",
   "made-up-links"
  ],
  "also": "documentation docs web search context7 outdated version library api up to date"
 },
 {
  "id": "eats-limit",
  "group": "Using the AI",
  "title": "Short chats, and what eats your limit",
  "when": "At every step the whole chat is read again.",
  "lead": "A long chat costs more, and it misses more: a plainly dangerous step was noticed 99.7 times in 100 in a short chat, 69 times in a very long one.",
  "do": [
   "One job, one chat. In the Claude app: **+ New**. In a terminal: `/clear`; `/resume` brings the old one back.",
   "You go on tomorrow? [Carry on tomorrow](#/flow/hand) shows how nothing gets lost.",
   "Away for more than an hour? Your next message pays for the whole chat again. Better a fresh one.",
   "What took most: the ring under the box in the app, `/usage` in a terminal.",
   "**At the limit:** it says when it's back. In a terminal, leave the chat open and it goes on by itself. Twice in one week? Take Sonnet for the everyday things."
  ],
  "mistake": "“One quick thing” in yesterday's long chat.",
  "prompts": [
   "handover"
  ],
  "why": [
   "context-rot",
   "long-talks",
   "models-now"
  ],
  "also": "usage limit cost tokens price expensive cache weekly long chat context reached"
 },
 {
  "id": "ask-why",
  "group": "Using the AI",
  "title": "Ask why, so that you can steer",
  "when": "You don't have to read code. You have to know what you own.",
  "lead": "Of 52 programmers who learned something new, those with an AI knew half of it afterwards, those without two thirds. Those who had the AI explain things kept up.",
  "do": [
   "After each larger piece, have it explained to you as the owner.",
   "`/btw why did you do it that way?` asks on the side, without stopping the work.",
   "Money, health, law, other people's data: somebody who knows the subject looks at it first."
  ],
  "mistake": "“Fix it”, again and again, and never “what was wrong?”.",
  "prompts": [
   "explain-it"
  ],
  "why": [
   "ask-explain",
   "subject"
  ],
  "also": "learn understand explain teach code"
 },
 {
  "id": "add-little",
  "group": "Using the AI",
  "title": "Don't install extras",
  "when": "Skills, plugins, connections: each one is read at the start of every chat.",
  "do": [
   "Start with nothing. Add one when you have missed it twice.",
   "Switch off what you don't use: `/mcp` for connections to other programs, `/plugin` for plugins.",
   "A plugin can run anything on your computer. Read what it will install before you press."
  ],
  "mistake": "Installing everything a video recommends.",
  "prompts": [
   "worth-it"
  ],
  "why": [
   "skill-crowd",
   "unsafe-skills",
   "skills-average"
  ],
  "also": "mcp plugin skill extension connector install"
 },
 {
  "id": "talk-to-it",
  "group": "Using the AI",
  "title": "Talk, then read it over",
  "when": "Three times as fast as typing on a phone.",
  "lead": "But of 919 students, those who sent spoken words unread got what they wanted less often. Read over first, there was no difference.",
  "do": [
   "Anywhere on Windows: the Windows key and `H`. In a terminal: `/voice`, then hold the space bar. In an editor: the microphone.",
   "Read it once before you send it, above all names, numbers and “not”.",
   "Say what you want first, then why. What you say along the way is read too."
  ],
  "mistake": "Sending it unread.",
  "why": [
   "spoken"
  ],
  "also": "voice dictation speech microphone speak"
 },
 {
  "id": "words-explained",
  "group": "Using the AI",
  "title": "Words, explained",
  "when": "What others say without explaining it.",
  "table": {
   "head": [
    "Word",
    "What it is"
   ],
   "rows": [
    [
     "Agent, helper, subagent",
     "A second Claude that your chat sends off for one job. [More](#/know/agent)"
    ],
    [
     "Token",
     "A piece of a word. What an AI reads and writes is counted in them, and your limit too."
    ],
    [
     "Terminal",
     "A window where you type commands instead of pressing buttons. You don't need one: the Claude app does the same."
    ],
    [
     "Editor",
     "A program that shows the files of your app, such as VS Code. You don't need that either."
    ],
    [
     "Git",
     "Remembers every version of your app. A saved version is called a **commit**, all of them together a **repository**, and a side copy to try things on a **branch**."
    ],
    [
     "GitHub",
     "A website that keeps a copy of all that. Private means: only you."
    ],
    [
     "`.gitignore`",
     "A list of files that never go into a saved version, such as keys."
    ],
    [
     "`.env`",
     "The file where keys go."
    ],
    [
     "Key, API key",
     "A password that one program uses at another. Whoever has it spends your money."
    ],
    [
     "`CLAUDE.md`",
     "Notes for Claude. It reads them at the start of every chat."
    ],
    [
     "Skill",
     "A page of instructions that Claude opens by itself when it fits. A **plugin** is a bundle of such add-ons."
    ],
    [
     "Server, host",
     "A computer that is always on and gives out your page. The firm that runs it is the host."
    ],
    [
     "Database",
     "Where an app keeps what people type in."
    ],
    [
     "Log file",
     "Where a program writes down what it did, to look up later."
    ]
   ]
  },
  "also": "glossary dictionary meaning explain commit branch repository terminal editor skill plugin server host"
 },
 {
  "id": "agent",
  "group": "Agents",
  "title": "What an agent is",
  "when": "A second Claude that your chat sends off for one job.",
  "lead": "Your chat can start other Claudes. Each gets one task, works on its own with an empty memory, and comes back with a report. Claude Code calls them subagents. You don't have to set anything up: say “send an agent to …”.",
  "draw": {
   "cols": [
    [
     [
      "You",
      "ask"
     ]
    ],
    [
     [
      "Your chat",
      "hands out"
     ]
    ],
    [
     [
      "Agent",
      "does one task"
     ],
     [
      "Agent",
      "does one task"
     ]
    ],
    [
     [
      "Your chat",
      "puts it together"
     ]
    ],
    [
     [
      "You",
      "decide"
     ]
    ]
   ]
  },
  "do": [
   "It gets the task and your project's notes. **It doesn't know what you said in the chat**, so whatever counts has to be in its task.",
   "Only its report comes back. The hundred files it read stay out of your chat, which stays short. That is half of its use.",
   "Two of the built-in ones, Explore and Plan, can only read. The general one can also write.",
   "They work in the background. You can go on typing meanwhile.",
   "A **team** is several that write to each other: an experiment, off by default, and costly. A **workflow** is a small program that sends out dozens in a fixed order, for jobs such as going through 500 files."
  ],
  "mistake": "Thinking it knows what you know.",
  "why": [
   "agent-sees",
   "many-read"
  ],
  "also": "subagent helper agents framework how do agents work team workflow"
 },
 {
  "id": "when-agent",
  "group": "Agents",
  "title": "When to send an agent, and when not",
  "when": "Several read better than one. One builds as well as a team, for less.",
  "table": {
   "head": [
    "The job",
    "Send agents?",
    "What was measured"
   ],
   "rows": [
    [
     "Search in several places at once",
     "**Yes**",
     "Questions that split up went 81% better."
    ],
    [
     "Read a lot to bring back a little",
     "**Yes**, one",
     "Your chat stays short, and a short chat misses less."
    ],
    [
     "Check something that is finished",
     "**Yes**, one that didn't build it",
     "Found more planted mistakes than the builder looking again: 28.6 against 21.7."
    ],
    [
     "Make several versions to choose from",
     "**Yes**, one each",
     "Several whole designs at once came out better than improving one."
    ],
    [
     "Build one thing",
     "No, one alone",
     "One did as well as every team, up to three times cheaper."
    ],
    [
     "Two on the same part",
     "No",
     "Together they did half as well as one alone."
    ],
    [
     "Steps that each need the one before",
     "No",
     "Up to 70% worse."
    ],
    [
     "Something small",
     "No",
     "Explaining it takes longer than doing it."
    ]
   ]
  },
  "prompts": [
   "split"
  ],
  "why": [
   "many-read",
   "one-writer",
   "two-on-one",
   "fresh-review",
   "parallel"
  ],
  "also": "parallel multi agent when to use dispatch"
 },
 {
  "id": "brief-agent",
  "group": "Agents",
  "title": "How to brief an agent",
  "when": "Like a good colleague who just walked in.",
  "lead": "Claude writes the task for its agents itself. It does that better when you ask for these five things. Without them agents did the same work twice, or left gaps.",
  "do": [
   "**The goal**, and what it is for.",
   "**What is known already**, and what was ruled out.",
   "**Where to look, and what it may touch.** “Only read” is a good default.",
   "**What comes back**: how long, in what form, and what counts as proof.",
   "**When to stop**: after how long, or when nothing new comes."
  ],
  "prompts": [
   "brief"
  ],
  "mistake": "Telling it what you think the answer is. It tends to come back with exactly that.",
  "why": [
   "agent-brief"
  ],
  "also": "delegate instructions task description subagent prompt"
 },
 {
  "id": "many-agents",
  "group": "Agents",
  "title": "How many agents, and what they cost",
  "when": "One for a question, two or three to compare. More only when you can say why.",
  "do": [
   "Each one draws on the same limit as your chat. One uses about four times what a chat uses, several together about fifteen times. So: one for a plain question.",
   "Two or three when they really look at different things, such as three samples of a look. More than ten only for research with ten real parts.",
   "Before a night: two. arjunkai once lost nine hours because many ran at once and the limit was reached at 1:20.",
   "A lock keeps it from getting out of hand: `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` in the [settings](#/know/locks). Four is a sensible stop."
  ],
  "mistake": "Sending more because it feels faster. For building it isn't.",
  "why": [
   "agent-cost",
   "night-lost",
   "no-hovering"
  ],
  "also": "tokens usage limit parallel how many agents price"
 },
 {
  "id": "trust-agent",
  "group": "Agents",
  "title": "How to trust what an agent brings back",
  "when": "A report is a claim. Check what you build on.",
  "do": [
   "Ask back: “What did you not check? What surprised you?” From the report alone readers learned half of the facts; asked directly, the agent knew 94 of 100.",
   "Look up the two or three numbers your decision hangs on. Of four that were brought to arjunkai in one morning, three were a little too strong.",
   "A checker's “it's right” is no proof: a fresh agent was right 53 times in 100, and that is a coin. Let it use the running app, and try it yourself.",
   "Want proof with every finding: how to see it again. And let it try each one twice before it tells you."
  ],
  "prompts": [
   "second-look"
  ],
  "mistake": "“It said it's done.” In one of four complaints about coding agents, it wasn't.",
  "why": [
   "report-half",
   "fresh-coin",
   "complaints"
  ],
  "also": "verify check report hallucination trust"
 },
 {
  "id": "ways-agents",
  "group": "Agents",
  "title": "Four ways to use agents",
  "when": "Decide who does what before you send them.",
  "draws": [
   {
    "t": "Many read, one writes",
    "l": "Research, or getting to know a large app. The readers don't see each other's work, so they don't copy each other's mistakes.",
    "cols": [
     [
      [
       "You",
       "one question"
      ]
     ],
     [
      [
       "Agent",
       "studies"
      ],
      [
       "Agent",
       "makers' pages"
      ],
      [
       "Agent",
       "your own files"
      ]
     ],
     [
      [
       "Your chat",
       "one page"
      ]
     ],
     [
      [
       "You",
       "decide"
      ]
     ]
    ],
    "prompt": "research"
   },
   {
    "t": "One builds, a fresh one checks",
    "l": "Anything others will rely on. The checker never sees how it was built, and uses it like a stranger. Once at the end, not after every step.",
    "cols": [
     [
      [
       "Your chat",
       "builds"
      ]
     ],
     [
      [
       "Agent",
       "uses it, tries to break it"
      ]
     ],
     [
      [
       "Your chat",
       "mends"
      ]
     ],
     [
      [
       "You",
       "try it"
      ]
     ]
    ],
    "back": [
     2,
     1,
     "once more"
    ],
    "prompt": "second-look"
   },
   {
    "t": "Three make, you pick",
    "l": "Looks, names, texts: whatever is a matter of taste. You choose without knowing which is which.",
    "cols": [
     [
      [
       "You",
       "say what you like"
      ]
     ],
     [
      [
       "Agent",
       "version 1"
      ],
      [
       "Agent",
       "version 2"
      ],
      [
       "Agent",
       "version 3"
      ]
     ],
     [
      [
       "You",
       "pick one"
      ]
     ]
    ],
    "prompt": "three"
   },
   {
    "t": "One after the other, with a check between",
    "l": "Long jobs and nights. A mistake that nobody sees makes the next step fail about twice as often, so each step is checked before the next one builds on it.",
    "cols": [
     [
      [
       "You",
       "goal and limits"
      ]
     ],
     [
      [
       "Your chat",
       "one step"
      ]
     ],
     [
      [
       "A check",
       "from outside"
      ]
     ],
     [
      [
       "Your chat",
       "saves it"
      ]
     ],
     [
      [
       "You",
       "one page"
      ]
     ]
    ],
    "back": [
     3,
     1,
     "next step"
    ],
    "prompt": "night-job"
   }
  ],
  "why": [
   "one-writer",
   "fresh-review",
   "no-hovering",
   "check-between"
  ],
  "also": "patterns orchestration pipeline fan out judge panel framework"
 },
 {
  "id": "common-tools",
  "group": "Your app",
  "title": "Use what most people use",
  "when": "The AI builds best with what it has seen most.",
  "lead": "In a test with 17 kinds of small app, each built with six sets of tools, the widely used ones worked far more often.",
  "do": [
   "Only for you: a page in your browser, or a small program on your computer.",
   "For others: a web page. There is nothing to install.",
   "What people type in: one database file (SQLite) is enough for up to 100,000 calls a day.",
   "Every part you leave out can't break."
  ],
  "mistake": "Building for a million people, and having three.",
  "skip": "You are only trying something out.",
  "prompts": [
   "plainest-way"
  ],
  "why": [
   "known-tools"
  ],
  "also": "tech stack framework react python database choose technology"
 },
 {
  "id": "laptop-dies",
  "group": "Your app",
  "title": "If your computer breaks",
  "when": "Two copies: one of the app, one of what is in it.",
  "do": [
   "**The app.** Git remembers every version, and Claude does it for you. The copy elsewhere is the switch in the first prompt below: **turn it on** if this is your only computer.",
   "**What is in it.** Git doesn't keep what people typed. Ask where that lies. In a simple web page it is in one browser: cleaning it up deletes it, and Safari may do that by itself after a week without a visit.",
   "At home: a copy every day, on another disk or in a cloud folder. Online: some hosts throw the app's files away at every update, so ask first.",
   "Once a month, bring a copy back into a practice version."
  ],
  "prompts": [
   "keep-versions",
   "data-copy-p"
  ],
  "mistake": "A copy that nobody ever brought back. And taking `/rewind` for one: it is only for what Claude just did.",
  "skip": "You could make it all again in ten minutes.",
  "why": [
   "cant-undo",
   "own-undo",
   "keys-private"
  ],
  "also": "backup lost laptop died git github version control restore undo history copy data database"
 },
 {
  "id": "onto-phones",
  "group": "Your app",
  "title": "Get it to others, and onto a phone",
  "when": "For a few people an app needs an address, not an app store.",
  "do": [
   "**First: does everybody have to see the same thing?** What is typed into a simple web page stays in that one browser; your sister sees nothing of it. If you share a list, it has to live online, and the app needs a database and usually a login. Say so in the first request.",
   "**The address.** Plain pages are online in minutes, free: at Cloudflare under Workers & Pages, Create application, you can drag your folder in. Let the AI lead you.",
   "**Onto the phone.** Open the address there. On an iPhone, in Safari: the share button, then Add to Home Screen. On Android, in Chrome: the menu, then Add to Home screen. From then on it opens like an app.",
   "**An app store** is hardly ever needed. At Apple it costs $99 a year."
  ],
  "then": {
   "t": "Before you send the address",
   "l": [
    "[Who can see and change what?](#/know/who-sees)",
    "[Is there a key in the page?](#/know/keys)",
    "[Is there a daily copy of what people type in?](#/know/laptop-dies)",
    "[Can a bill come, and does it stop?](#/know/bill-cap)",
    "[What do we keep about people?](#/know/little-about)",
    "Somebody who has never seen it tries it, on a phone: [Try it as somebody new](#/prompts/new-person)"
   ]
  },
  "prompts": [
   "go-online"
  ],
  "mistake": "Sending the address before you know who can open it. Whoever has it, can.",
  "skip": "Only you use it, on one computer.",
  "why": [
   "one-browser",
   "not-theirs"
  ],
  "also": "phone mobile iphone android share publish host deploy online website address url family friends neighbours install home screen app store"
 },
 {
  "id": "keys",
  "group": "Your app",
  "title": "Keep keys where nobody finds them",
  "when": "A key is a password for a service. Whoever has it spends your money.",
  "lead": "Among public versions saved with Claude Code, 3.2 in 100 held a key: twice as many as usual.",
  "do": [
   "Keys go into a file called `.env`. You type them in there yourself, and Git leaves that file out.",
   "Whatever a web page receives, everybody can read. No key ever goes in there.",
   "One got out? First make a new one at the service and delete the old one. Taking it out of the files isn't enough."
  ],
  "mistake": "Pasting a key into the chat “just this once”.",
  "skip": "Your app needs no key.",
  "prompts": [
   "find-keys"
  ],
  "why": [
   "keys-leak",
   "keys-private"
  ],
  "also": "api key secret password token env leak"
 },
 {
  "id": "bill-cap",
  "group": "Your app",
  "title": "Put a cap on every bill",
  "when": "Before the first use, not after the first bill.",
  "lead": "A stolen key cost a small company $82,314 in two days. Before that, it paid $180 a month.",
  "do": [
   "Begin with a plan that stops when it is full, instead of one that sends a bill.",
   "You pay for something? Set the cap the same day.",
   "A warning is not a cap. Some services only send you a mail and go on.",
   "Keys for an AI have a limit of their own in the service's settings."
  ],
  "mistake": "Taking a warning for a cap.",
  "skip": "Nothing in it has your card.",
  "prompts": [
   "cap-bills"
  ],
  "why": [
   "key-bill"
  ],
  "also": "cost spending limit hosting vercel cloudflare billing price"
 },
 {
  "id": "who-sees",
  "group": "Your app",
  "title": "Logins and privacy: who sees what",
  "when": "As soon as others reach it online.",
  "lead": "Of 200 apps built with an AI and put online, 64 in 100 let people reach what wasn't theirs.",
  "do": [
   "A few people you know: a ready-made login in front of the whole app, such as Cloudflare Access (free for up to 50).",
   "Many people: a ready-made login inside, such as Google's or Supabase's. Never let the AI invent one.",
   "Try it: signed out, in a private window, then as two different people."
  ],
  "mistake": "Hiding a button, and believing the door is shut.",
  "skip": "Only you use it, and it isn't online.",
  "prompts": [
   "who-sees-p"
  ],
  "why": [
   "not-theirs"
  ],
  "also": "login access permissions security accounts privacy supabase"
 },
 {
  "id": "holes",
  "group": "Your app",
  "title": "Have somebody else look for holes",
  "when": "Before others use it.",
  "lead": "Asked to be safe from the start, the same six apps came out with 24 holes instead of 51.",
  "do": [
   "Say in the first request who will use it, and that it has to be “ready for production”. In one test that alone brought known holes back in 11 of 100 tries instead of 26.",
   "Then let a fresh chat try to break in, on a copy.",
   "Own logins, health, money, children: somebody who understands code has to look at it."
  ],
  "mistake": "Reading “nothing found” as “safe”.",
  "skip": "Only you use it, on your own computer.",
  "prompts": [
   "find-holes"
  ],
  "why": [
   "safe-from-start",
   "not-theirs"
  ],
  "also": "security audit vulnerability hacker pentest review"
 },
 {
  "id": "when-breaks",
  "group": "Your app",
  "title": "Be the first to know when it breaks",
  "when": "Old things break quietly when new ones come.",
  "lead": "In 100 jobs of about eight months each, 18 of 20 AI models broke something old in at least half of them.",
  "do": [
   "One test that does the app's main job to its last result, each time a version is saved.",
   "No hidden errors: a plain line on the screen, the details in a log file, no passwords in it.",
   "Others use it? A service writes to you when it's down (UptimeRobot) or has an error (Sentry). Both have a free plan.",
   "In the app itself: “Something wrong? Write to me.”"
  ],
  "mistake": "Taking passed tests for a working app. They guard only what worked before.",
  "skip": "Only you use it. Keep the log file.",
  "prompts": [
   "tell-me-first"
  ],
  "why": [
   "old-breaks"
  ],
  "also": "monitoring tests errors logs sentry uptime ci github actions"
 },
 {
  "id": "monthly",
  "group": "Your app",
  "title": "Mend known holes once a month",
  "when": "Your app stands on ready-made parts by strangers.",
  "lead": "Sometimes one of them has a hole. React, which very many apps use, mended one of the worst kind on 3 December 2025; apps without a server weren't touched. Those who don't update keep it.",
  "do": [
   "GitHub writes to you about known holes: Settings, Advanced Security, Dependabot alerts.",
   "Update only what has a hole, one at a time, with every test after each.",
   "Look up a new part before it goes in: 4 or 5 of 100 that AIs name don't exist, and somebody may be waiting under that name."
  ],
  "mistake": "“Update everything”, the evening before others need it.",
  "skip": "It is only on your computer. Then twice a year will do.",
  "prompts": [
   "monthly-mends"
  ],
  "why": [
   "made-up-parts"
  ],
  "also": "update dependencies packages npm dependabot maintenance"
 },
 {
  "id": "little-about",
  "group": "Your app",
  "title": "Keep little about people",
  "when": "What you don't keep can't get out.",
  "do": [
   "Ask for every field: what stops working without it?",
   "People in Europe use it? Then the law wants a page that says what you keep and why, a way to delete it, and word to the authority within 72 hours after a harmful leak. Free apps are no exception.",
   "Two buttons in the app: “My data” and “Delete everything”."
  ],
  "mistake": "A copied privacy page that promises what the app doesn't do.",
  "skip": "It holds only your own data.",
  "prompts": [
   "little-about-p"
  ],
  "also": "privacy gdpr personal data law policy"
 }
];
