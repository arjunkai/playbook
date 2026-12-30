PB.know = [
 {
  "id": "see-app",
  "group": "Using the AI",
  "title": "Let Claude see and use your app",
  "when": "The most useful thing you can do for it.",
  "lead": "When an AI clicks through the running app and fixes what it finds, its results score 16 to 22 points higher out of 100. Unless you ask, it often doesn’t even look.",
  "do": [
   "Ask for it: “Use the app yourself, the way I would, and show me a picture of each step.”",
   "The Claude desktop app opens what you build in its own Browser pane and checks its changes there. In an editor or a terminal, Claude needs the browser extension “Claude in Chrome”.",
   "`/verify` starts the app and tries the last change.",
   "If something looks wrong, paste a screenshot and ask “What do you see?” before you say what you think it is."
  ],
  "mistake": "Only trying what’s new. Things that worked before can break without anyone noticing.",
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
  "title": "Say what you saw, not why it happened",
  "when": "If you guess the reason, Claude often goes along with it.",
  "lead": "When people gave the wrong reason for a bug, the best model objected 86 times out of 100, and the one below it 46. The rest of the time it went along.",
  "do": [
   "Say what you clicked, what happened and what you expected. Ask for the reason instead of naming one.",
   "One sentence helps more than any other: **“Check what I just said against the project before you act.”** With it, at least 96 of 100 wrong reasons were caught.",
   "When it says “done”, ask for proof: a screenshot, or the command and its output.",
   "Read its report to the end. That’s often where it mentions what it didn’t get done."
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
  "title": "Which model to use",
  "when": "The cheaper one is good enough more often than you’d think.",
  "table": {
   "head": [
    "When",
    "Use",
    "What the tests showed"
   ],
   "rows": [
    [
     "Every day, on a small plan or near your limit",
     "Sonnet",
     "As good at building web apps as Opus: 83 against 80 out of 100, and 49 against 40 with ten requests in a row, for a little over half the price."
    ],
    [
     "You have plenty of limit left, or the job isn’t clear",
     "Opus, with thinking on **medium** (the default)",
     "Anthropic recommends it for hard, open-ended jobs. The highest thinking level scored 82 instead of 80 and cost at least two and a half times as much."
    ],
    [
     "You can only show the bug in a picture",
     "The older Opus: `/model claude-opus-5-5`",
     "It fixed 70 of 100. Today’s Opus fixed 62, Sonnet 50."
    ],
    [
     "It failed twice",
     "First give it a way to check its own work. Then try more thinking, then Fable",
     "Fable costs about 40% more than Opus."
    ],
    [
     "Agents that only look things up",
     "“Use Haiku for this”",
     "The manual recommends it. Otherwise agents use the same model as your chat."
    ]
   ]
  },
  "do": [
   "In the Claude app, you pick the model at the right end of the box you type in. In a terminal: `/model sonnet`, `/effort high`.",
   "A difference of less than four points is luck, so don’t worry about it.",
   "In a terminal, your choice also applies to every new chat. Press `s` in the list to change only this one."
  ],
  "mistake": "Setting everything to “max”. It uses up your limit two to three times as fast and wasn’t any better.",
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
  "when": "Your yes matters most before the work starts.",
  "lead": "People who get asked over and over just click yes. Out of 1,053 testers, 14 in 100 stopped a clearly dangerous command, and after fifty questions only 5 did. The automatic check stopped 89.",
  "do": [
   "For a big or unclear job, use **Plan**. Read which screens change, what gets deleted and how you’ll know it works.",
   "For everyday work, use **Auto**. A second AI looks at the risky steps. Never use “Bypass permissions” on your own computer.",
   "Anything that must never happen needs a [lock](#/know/locks), a setting that blocks it. In a test with deliberately unclear requests, Auto let through 81 of 100 things it should have stopped.",
   "To switch: `Shift+Tab` in a terminal, `Ctrl+Shift+M` in the desktop app."
  ],
  "mistake": "Choosing “Yes, and don’t ask again” for something like `git push`. After that, nobody looks at it anymore.",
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
  "title": "Stop it early and go back",
  "when": "Experienced people interrupt twice as often as beginners.",
  "do": [
   "Watch the first minute. If it’s going the wrong way, press `Esc`. Whatever is already done stays.",
   "To add something while it works, type it and press Enter. Claude reads it as it goes.",
   "To undo what it just did, type `/rewind`. For anything older: [Go back to a version that worked](#/prompts/go-back).",
   "If you’ve corrected it twice and it’s still wrong, start a new chat with one message that has everything you learned."
  ],
  "mistake": "Using `/rewind` as a backup. It misses what commands and agents changed.",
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
  "title": "Make it read the current docs",
  "when": "Claude’s knowledge stops at a certain date, and the tools your app uses keep changing.",
  "lead": "With things that had changed recently, 43 of 100 pieces of its code ran. With the docs in front of it and a larger model, 66 did.",
  "do": [
   "Say “look it up on the official page first”. It doesn’t always do that by itself.",
   "If you know the page, paste its address. For a file, type `@` and its name.",
   "Ask for the address and the date, and open the page. Of the addresses AIs give, 3 to 13 in 100 never existed."
  ],
  "mistake": "Trusting a link nobody opened.",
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
  "title": "Keep chats short",
  "when": "Claude rereads the whole chat at every step.",
  "lead": "A long chat costs more, and Claude misses more in it. It noticed a clearly dangerous step 99.7 times out of 100 in a short chat, and 69 times in a very long one.",
  "do": [
   "Use one chat for one job. In the Claude app: **+ New**. In a terminal: `/clear`, and `/resume` brings the old one back.",
   "Continuing tomorrow? [Pick up where you left off](#/flow/hand) shows how to do it without losing anything.",
   "If you’ve been away for more than an hour, your next message makes Claude process the whole chat again, and that counts against your limit. Starting a new one is cheaper.",
   "To see what used the most: the ring under the text box in the app, or `/usage` in a terminal.",
   "**If you hit the limit,** it tells you when it’s back. In a terminal, leave the chat open and it continues by itself. If it happens twice in one week, use Sonnet for everyday things."
  ],
  "mistake": "Asking “one quick thing” in yesterday’s long chat.",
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
  "title": "Ask why",
  "when": "You don’t have to read code, but you should know how your app works.",
  "lead": "52 programmers learned something new. Afterwards, the ones with an AI knew half of it and the ones without knew two thirds. The ones who had the AI explain things kept up.",
  "do": [
   "After each bigger feature, ask Claude to explain it to you as the owner.",
   "`/btw why did you do it that way?` asks a side question without stopping the work.",
   "For money, health, law or other people’s data, have someone who knows the subject look at it first."
  ],
  "mistake": "Saying “fix it” over and over and never asking “what was wrong?”.",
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
  "when": "Claude reads every skill, plugin and connection at the start of every chat.",
  "do": [
   "Start with nothing. Add one when you’ve needed it twice.",
   "Turn off what you don’t use: `/mcp` for connections to other programs, `/plugin` for plugins.",
   "A plugin can run anything on your computer, so read what it installs before you click."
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
  "title": "Talk instead of typing",
  "when": "On a phone it’s three times as fast.",
  "lead": "In a test with 919 students, the ones who sent spoken messages without reading them got what they wanted less often. When they read them first, there was no difference.",
  "do": [
   "Anywhere on Windows: the Windows key and `H`. In a terminal: `/voice`, then hold the space bar. In an editor: the microphone button.",
   "Read it once before you send it, especially names, numbers and the word “not”.",
   "Say what you want first, then why. Claude also reads everything you say along the way."
  ],
  "mistake": "Sending it without reading it.",
  "why": [
   "spoken"
  ],
  "also": "voice dictation speech microphone speak"
 },
 {
  "id": "words-explained",
  "group": "Using the AI",
  "title": "Words you’ll run into",
  "when": "What people say without explaining it.",
  "table": {
   "head": [
    "Word",
    "What it means"
   ],
   "rows": [
    [
     "Agent, helper, subagent",
     "A second Claude that your chat sends off to do one job. [More](#/know/agent)"
    ],
    [
     "Token",
     "A piece of a word. Everything an AI reads and writes is counted in tokens, and so is your limit."
    ],
    [
     "Opus, Sonnet, Haiku, Fable",
     "Claude’s models. Sonnet is enough for most things, and Opus is for hard ones. Haiku is quick and good for looking things up. Fable costs the most. [Which one](#/know/which-model)"
    ],
    [
     "Terminal",
     "A window where you type commands instead of clicking buttons. You don’t need one, because the Claude app does the same."
    ],
    [
     "Editor",
     "A program that shows your app’s files, like VS Code. You don’t need that either."
    ],
    [
     "Git",
     "It remembers every version of your app. A saved version is called a **commit**, all of them together are a **repository**, and a side copy for trying things out is a **branch**."
    ],
    [
     "GitHub",
     "A website that keeps a copy of all that. “Private” means only you can see it."
    ],
    [
     "`.gitignore`",
     "A list of files that never go into a saved version, like keys."
    ],
    [
     "`.env`",
     "The file where keys go."
    ],
    [
     "Key, API key",
     "A password one program uses to talk to another. Anyone who has it can spend your money."
    ],
    [
     "`CLAUDE.md`",
     "Notes for Claude. It reads them at the start of every chat."
    ],
    [
     "Skill",
     "A page of instructions that Claude opens by itself when it fits the job. A **plugin** is a bundle of add-ons like that."
    ],
    [
     "Server, host",
     "A computer that’s always on and sends out your page. The company that runs it is the host."
    ],
    [
     "Database",
     "Where an app keeps what people type in."
    ],
    [
     "Log file",
     "Where a program writes down what it did, so you can look it up later."
    ]
   ]
  },
  "also": "glossary dictionary meaning explain model opus sonnet haiku fable commit branch repository terminal editor skill plugin server host"
 },
 {
  "id": "agent",
  "group": "Agents",
  "title": "What an agent is",
  "when": "A second Claude that your chat sends off to do one job.",
  "lead": "Your chat can start other Claudes. Each one gets a task, works on its own with no memory of your chat, and comes back with a report. Claude Code calls them subagents. There’s nothing to set up. Just say “send an agent to …”.",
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
      "splits it up"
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
      "sums it up"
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
   "It gets the task and your project notes. **It doesn’t know what you said in the chat**, so anything important has to be in its task.",
   "Only the report comes back. The hundred files it read stay out of your chat, so your chat stays short. That’s half the point.",
   "Two of the built-in ones, Explore and Plan, can only read. The general one can also change files.",
   "They work in the background, so you can keep typing.",
   "A **team** is several agents that write to each other. It’s experimental, off by default, and expensive. A **workflow** is a small program that sends out dozens in a fixed order, for jobs like going through 500 files."
  ],
  "mistake": "Assuming it knows what you know.",
  "why": [
   "agent-sees",
   "many-read"
  ],
  "also": "subagent helper agents framework how do agents work team workflow"
 },
 {
  "id": "when-agent",
  "group": "Agents",
  "title": "When to use an agent",
  "when": "Several agents are better at reading than one. For building, one does just as well and costs less.",
  "table": {
   "head": [
    "The job",
    "Use agents?",
    "What the tests showed"
   ],
   "rows": [
    [
     "Searching several places at once",
     "**Yes**",
     "Agents did 81% better on questions that can be split up."
    ],
    [
     "Reading a lot to find a little",
     "**Yes**, one",
     "Your chat stays short, and Claude misses less in a short chat."
    ],
    [
     "Checking something that’s finished",
     "**Yes**, one that didn't build it",
     "It found more planted mistakes than the builder checking its own work: it scored 28.6 out of 100, and the builder scored 21.7."
    ],
    [
     "Making several versions to choose from",
     "**Yes**, one for each",
     "Several complete designs at once turned out better than improving one."
    ],
    [
     "Building one thing",
     "No, just one",
     "One did as well as every team and was up to three times cheaper."
    ],
    [
     "Two working on the same part",
     "No",
     "Together they did half as well as one alone."
    ],
    [
     "Steps that depend on each other",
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
  "when": "Imagine a good coworker who just walked in.",
  "lead": "Claude writes the instructions for its agents itself, and does it better when you ask for these five things. Without them, agents did the same work twice or missed things.",
  "do": [
   "**The goal**, and what it’s for.",
   "**What’s already known**, and what’s been ruled out.",
   "**Where to look, and what it may change.** “Only read” is a good default.",
   "**What to send back**: how long, in what form, and what counts as proof.",
   "**When to stop**: after a set time, or when nothing new turns up."
  ],
  "prompts": [
   "brief"
  ],
  "mistake": "Telling it what you think the answer is. It will probably come back with exactly that.",
  "why": [
   "agent-brief"
  ],
  "also": "delegate instructions task description subagent prompt"
 },
 {
  "id": "many-agents",
  "group": "Agents",
  "title": "How many agents to use",
  "when": "One for a question, two or three to compare. Use more only if you can say why.",
  "do": [
   "Every agent uses the same limit as your chat. One uses about four times as much as a chat, several together about fifteen times. For a simple question, use one.",
   "Use two or three if they’re really looking at different things, like three versions of a design. More than ten only makes sense for research with ten separate parts.",
   "Overnight, use two. arjunkai once lost nine hours because many ran at once and the limit was reached at 1:20.",
   "A lock keeps it under control: `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` in the [settings](#/know/locks). Four is a sensible maximum."
  ],
  "mistake": "Sending more because it feels faster. For building, it isn’t.",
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
  "title": "Can you trust an agent’s report?",
  "when": "Check anything you’re going to build on.",
  "do": [
   "Ask it: “What didn’t you check? What surprised you?” From the report alone, readers learned half of the facts. When asked directly, the agent knew 94 out of 100.",
   "Look up the two or three numbers your decision depends on. Of four that were brought to arjunkai in one morning, three were a little exaggerated.",
   "If a checker says “it’s right”, that proves very little. A new agent was right 53 times out of 100, about the same as a coin flip. Have it use the running app, and try it yourself.",
   "Ask for proof with every problem: the steps to see it again. Have it try each one twice before it tells you."
  ],
  "prompts": [
   "second-look"
  ],
  "mistake": "Believing “it said it’s done”. In about one of four complaints about coding agents, the work wasn’t really done.",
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
    "t": "Several read, one writes",
    "l": "For research, or getting to know a large app. The readers don’t see each other’s work, so they don’t copy each other’s mistakes.",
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
       "official pages"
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
    "t": "One builds, a new one checks",
    "l": "For anything other people will rely on. The checker never sees how it was built and uses it like a stranger. Once at the end is enough. You don’t need it after every step.",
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
       "fixes it"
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
    "t": "Three each make a version, you pick",
    "l": "For designs, names and text, where it’s a matter of taste. You choose without knowing which is which.",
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
    "t": "One step at a time, with a check in between",
    "l": "For long jobs and nights. If nobody notices a mistake, the next step fails about twice as often, so each step gets checked before the next one starts.",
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
       "tests it"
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
  "when": "AI is best at building with tools it has seen a lot.",
  "lead": "In a test with 17 kinds of small app, each built with six sets of tools, the popular ones worked far more often.",
  "do": [
   "If it’s only for you: a page in your browser, or a small program on your computer.",
   "If other people use it: a website, because there’s nothing to install.",
   "For what people type in, one database file (SQLite) is enough for up to 100,000 calls a day.",
   "Anything you leave out can’t break."
  ],
  "mistake": "Building for a million people when you have three.",
  "skip": "You’re only trying something out.",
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
  "when": "Keep two copies: one of the app, and one of the data in it.",
  "do": [
   "**The app.** Git remembers every version, and Claude does it for you. The switch in the first prompt below also keeps a copy online. **Turn it on** if this is your only computer.",
   "**The data.** Git doesn’t keep what people typed in. Ask Claude where it’s stored. A simple web page keeps it in one browser. Clearing that browser deletes it, and Safari may do that by itself after a week without a visit.",
   "At home, make a copy every day on another disk or in a cloud folder. Online, some hosts delete the app’s files at every update, so ask first.",
   "Once a month, restore a copy into a practice version."
  ],
  "prompts": [
   "keep-versions",
   "data-copy-p"
  ],
  "mistake": "Having a backup nobody ever restored. And using `/rewind` as one: it only covers what Claude just did.",
  "skip": "You could redo it all in ten minutes.",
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
  "title": "Share it, and get it on a phone",
  "when": "For a few people, all you need is a link. You don’t need an app store.",
  "do": [
   "**First: does everyone need to see the same thing?** What you type into a simple web page stays in that one browser, so your sister won’t see it. If you’re sharing a list, it has to live online, and the app needs a database and usually a login. Say so in your first request.",
   "**The link.** Simple pages can be online in minutes, for free. At Cloudflare, under Workers & Pages, Create application, you can drag your folder in. Let Claude walk you through it.",
   "**On the phone.** Open the link there. On an iPhone, in Safari: the share button, then Add to Home Screen. On Android, in Chrome: the menu, then Add to Home screen. After that it opens like an app.",
   "**An app store** is rarely necessary. Apple charges $99 a year."
  ],
  "then": {
   "t": "Before you send the link",
   "l": [
    "[Who can see and change what?](#/know/who-sees)",
    "[Is there a key in the page?](#/know/keys)",
    "[Is there a daily backup of what people type in?](#/know/laptop-dies)",
    "[Can it cost you money, and does it stop at a limit?](#/know/bill-cap)",
    "[What do you store about people?](#/know/little-about)",
    "Has someone who’s never seen it tried it on a phone? [Try it as a new user](#/prompts/new-person)"
   ]
  },
  "prompts": [
   "go-online"
  ],
  "mistake": "Sending the link before you know who can open it. Anyone who has it can.",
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
  "title": "Keep your keys safe",
  "when": "A key is a password for a service. Anyone who has it can spend your money.",
  "lead": "Of the public versions saved with Claude Code, 3.2 in 100 had a key in them, twice as many as usual.",
  "do": [
   "Keys go in a file called `.env`. You type them in yourself, and Git leaves that file out.",
   "Anyone can read what a web page receives, so never put a key in there.",
   "If one gets out, make a new one at the service first and delete the old one. Taking it out of the files isn’t enough."
  ],
  "mistake": "Pasting a key into the chat “just this once”.",
  "skip": "Your app doesn’t need a key.",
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
  "title": "Set a spending limit",
  "when": "Do it before you use a service for the first time.",
  "lead": "A stolen key cost a small company $82,314 in two days. Before that, it was paying $180 a month.",
  "do": [
   "Start with a plan that stops when it’s used up instead of sending you a bill.",
   "If you pay for something, set the limit the same day.",
   "A warning isn’t a limit. Some services only send you an email and keep charging.",
   "AI keys have their own limit in the service’s settings."
  ],
  "mistake": "Thinking a warning will stop the spending.",
  "skip": "No service has your credit card.",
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
  "title": "Logins and privacy",
  "when": "You need these as soon as other people can reach your app online.",
  "lead": "Of 200 apps built with AI and put online, 64 in 100 let people get to things that weren’t theirs.",
  "do": [
   "For a few people you know, put a ready-made login in front of the whole app, like Cloudflare Access (free for up to 50).",
   "For lots of people, use a ready-made login inside the app, like Google’s or Supabase’s. Never let AI make up its own.",
   "Test it signed out, in a private window, and then as two different people."
  ],
  "mistake": "Hiding a button and thinking that keeps people out.",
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
  "title": "Have someone look for security holes",
  "when": "Before other people use it.",
  "lead": "When the AI was asked for security from the start, the same six apps had 24 security holes instead of 51.",
  "do": [
   "In your first request, say who will use it and that it has to be “ready for production”. In one test, that alone cut known holes from 26 in 100 tries to 11.",
   "Then have a new chat try to break into a copy.",
   "If your app has its own logins, or deals with health, money or children, someone who understands code has to look at it."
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
  "title": "Find out first when it breaks",
  "when": "New features can break old ones without anyone noticing.",
  "lead": "In 100 projects of about eight months each, 18 of 20 AI models broke something old in at least half of them.",
  "do": [
   "Have one test that does the app’s main job all the way to the result, every time you save a version.",
   "Don’t hide errors. Show a short message on the screen and put the details in a log file, without any passwords.",
   "If other people use it, a service can email you when it’s down (UptimeRobot) or has an error (Sentry). Both have a free plan.",
   "Add a link in the app: “Something wrong? Write to me.”"
  ],
  "mistake": "Thinking the app works because the tests pass. They only cover what worked before.",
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
  "title": "Update it once a month",
  "when": "Your app is built on code written by other people.",
  "lead": "Sometimes that code has a security hole. React, which a huge number of apps use, fixed one of the worst kind on December 3, 2025. Apps without a server weren’t affected. If you never update, you still have the hole.",
  "do": [
   "GitHub can email you about known holes: Settings, Advanced Security, Dependabot alerts.",
   "Only update what has a hole, one at a time, and run every test after each.",
   "Look up any new package before you install it. Of 100 that AIs suggest, 4 or 5 don’t exist, and someone may have put something harmful under that name."
  ],
  "mistake": "Updating everything the evening before other people need it.",
  "skip": "It only runs on your computer. Then twice a year is enough.",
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
  "title": "Store as little as you can about people",
  "when": "What you don’t store can’t be stolen.",
  "do": [
   "For every field, ask: what stops working without it?",
   "If people in Europe use it, the law requires a page that says what you keep and why, a way to delete it, and telling the authorities within 72 hours after a harmful leak. That applies to free apps too.",
   "Put two buttons in the app: “My data” and “Delete everything”."
  ],
  "mistake": "Copying a privacy page that promises things your app doesn’t do.",
  "skip": "It only has your own data.",
  "prompts": [
   "little-about-p"
  ],
  "also": "privacy gdpr personal data law policy"
 }
];
