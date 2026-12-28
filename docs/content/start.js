PB.start = {
 "line": "Guides and ready-made prompts for building your own apps with an AI. Pick one; it takes you through, step by step. New to it? [How to begin](#/begin), or [see one app made](#/examples/plant-log)",
 "ways": [
  {
   "icon": "hammer",
   "t": "Build a new app",
   "l": "From an idea to a working app",
   "to": "#/flow/build"
  },
  {
   "icon": "square-pen",
   "t": "Change or add something",
   "l": "In an app that already works",
   "to": "#/flow/change"
  },
  {
   "icon": "bug",
   "t": "Fix something broken",
   "l": "Find the cause, then fix it",
   "to": "#/flow/fix"
  },
  {
   "icon": "palette",
   "t": "Make it look good",
   "l": "Real examples, then you pick",
   "to": "#/flow/look"
  },
  {
   "icon": "shield-check",
   "t": "Check it",
   "l": "Before anybody else relies on it",
   "to": "#/flow/check"
  },
  {
   "icon": "telescope",
   "t": "Research a question",
   "l": "Several agents, one page",
   "to": "#/flow/find"
  },
  {
   "icon": "moon",
   "t": "Let it work on its own",
   "l": "Overnight, or while you're out",
   "to": "#/flow/night"
  },
  {
   "icon": "send",
   "t": "Carry on tomorrow",
   "l": "In a new chat, or elsewhere",
   "to": "#/flow/hand"
  }
 ],
 "rules": [
  {
   "t": "Say what you want, not how",
   "l": "The result and the reason, not the way there. Claude is better at the way than at guessing what you want."
  },
  {
   "t": "Give it your real content",
   "l": "Real content, real pictures, real files. A description of them is worth much less."
  },
  {
   "t": "Get something to press early",
   "l": "Something to press in an hour beats a plan of ten pages. You know what you want when you see it."
  },
  {
   "t": "Say how you will see that it’s done",
   "l": "A test, a picture, a count: something outside Claude's own opinion."
  },
  {
   "t": "Check the whole way, not only the new part",
   "l": "After a change, go on to the very end. What comes after it has to be right too."
  },
  {
   "t": "Let somebody else check",
   "l": "Whoever made it can't see it any more. That goes for Claude too: check in a new chat."
  },
  {
   "t": "Few notes, more checks that run by themselves",
   "l": "Every line in the notes is read every time. A check that runs by itself needs no reading."
  },
  {
   "t": "Taste, money and what goes out are yours",
   "l": "Those three it asks you about. Everything else it can decide and tell you."
  }
 ],
 "need": "Let your AI use this playbook",
 "lead": "Copy one line, paste it in, and say what you want. An AI that works in a folder on your computer, like Claude Code, can build with it. A chat in the browser, like ChatGPT, can plan with you: give it {file} too.",
 "tools": "Any AI can read this. To build an app it has to work in a folder on the person’s computer, as Claude Code does.",
 "map": "<svg class=\"whole\" viewBox=\"0 0 1120 502\" role=\"group\" aria-label=\"The way of an app: know, see, build, check. What you notice by using it leads back to the moments.\"><defs><marker id=\"wa\" viewBox=\"0 0 8 8\" refX=\"6\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M1 1l5 3-5 3\"/></marker></defs><text x=\"0\" y=\"53\" class=\"h\">Know</text><a href=\"#/flow/build/page\"><rect x=\"128\" y=\"16\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"144\" y=\"42\" class=\"b\">Describe your app</text><text x=\"144\" y=\"61\" class=\"s\">and when to stop</text></a><path d=\"M332 47 H383.3333333333333\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/hard\"><rect x=\"393.3333333333333\" y=\"16\" width=\"196\" height=\"62\" rx=\"12\" class=\"\"/><text x=\"409.3333333333333\" y=\"42\" class=\"b\">Test the risky part</text><text x=\"409.3333333333333\" y=\"61\" class=\"s\">roughly, then away</text></a><path d=\"M597.3333333333333 47 H648.6666666666666\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/real\"><rect x=\"658.6666666666666\" y=\"16\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"674.6666666666666\" y=\"42\" class=\"b\">Look at real apps</text><text x=\"674.6666666666666\" y=\"61\" class=\"s\">you point at one</text></a><path d=\"M756.6666666666666 82 V94 Q756.6666666666666 102 748.6666666666666 102 H234 Q226 102 226 110 V118\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"0\" y=\"163\" class=\"h\">See</text><a href=\"#/flow/build/content\"><rect x=\"128\" y=\"126\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"144\" y=\"152\" class=\"b\">Write the real texts</text><text x=\"144\" y=\"171\" class=\"s\">word for word</text></a><path d=\"M332 157 H383.3333333333333\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/samples\"><rect x=\"393.3333333333333\" y=\"126\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"409.3333333333333\" y=\"152\" class=\"b\">Make three samples</text><text x=\"409.3333333333333\" y=\"171\" class=\"s\">you pick one</text></a><path d=\"M597.3333333333333 157 H648.6666666666666\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/live\"><rect x=\"658.6666666666666\" y=\"126\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"674.6666666666666\" y=\"152\" class=\"b\">One part that works</text><text x=\"674.6666666666666\" y=\"171\" class=\"s\">you use it two days</text></a><path d=\"M756.6666666666666 192 V204 Q756.6666666666666 212 748.6666666666666 212 H234 Q226 212 226 220 V228\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"0\" y=\"273\" class=\"h\">Build</text><a href=\"#/flow/build/type\"><rect x=\"128\" y=\"236\" width=\"196\" height=\"62\" rx=\"12\" class=\"\"/><text x=\"144\" y=\"262\" class=\"b\">Write the look down</text><text x=\"144\" y=\"281\" class=\"s\">so that it stays</text></a><path d=\"M332 267 H383.3333333333333\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/map\"><rect x=\"393.3333333333333\" y=\"236\" width=\"196\" height=\"62\" rx=\"12\" class=\"\"/><text x=\"409.3333333333333\" y=\"262\" class=\"b\">List every screen</text><text x=\"409.3333333333333\" y=\"281\" class=\"s\">the empty one too</text></a><path d=\"M597.3333333333333 267 H648.6666666666666\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/slice\"><rect x=\"658.6666666666666\" y=\"236\" width=\"196\" height=\"62\" rx=\"12\" class=\"\"/><text x=\"674.6666666666666\" y=\"262\" class=\"b\">Build the rest</text><text x=\"674.6666666666666\" y=\"281\" class=\"s\">one thing at a time</text></a><path d=\"M756.6666666666666 302 V314 Q756.6666666666666 322 748.6666666666666 322 H234 Q226 322 226 330 V338\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"0\" y=\"383\" class=\"h\">Check</text><a href=\"#/flow/build/fresh\"><rect x=\"128\" y=\"346\" width=\"196\" height=\"62\" rx=\"12\" class=\"\"/><text x=\"144\" y=\"372\" class=\"b\">A new chat tests it</text><text x=\"144\" y=\"391\" class=\"s\">then a second one</text></a><path d=\"M332 377 H383.3333333333333\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/new3\"><rect x=\"393.3333333333333\" y=\"346\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"409.3333333333333\" y=\"372\" class=\"b\">Watch three people</text><text x=\"409.3333333333333\" y=\"391\" class=\"s\">you stay silent</text></a><path d=\"M597.3333333333333 377 H648.6666666666666\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/out\"><rect x=\"658.6666666666666\" y=\"346\" width=\"196\" height=\"62\" rx=\"12\" class=\"you\"/><text x=\"674.6666666666666\" y=\"372\" class=\"b\">Give it to others</text><text x=\"674.6666666666666\" y=\"391\" class=\"s\">after your yes</text></a><path d=\"M860.6666666666666 157 H894.6666666666666 Q904.6666666666666 157 904.6666666666666 147 V69 Q904.6666666666666 59 894.6666666666666 59 H866.6666666666666\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"916.6666666666666\" y=\"112\" class=\"s\">not the one yet</text><path d=\"M860.6666666666666 377 H894.6666666666666 Q904.6666666666666 377 904.6666666666666 367 V289 Q904.6666666666666 279 894.6666666666666 279 H866.6666666666666\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"916.6666666666666\" y=\"332\" class=\"s\">what you notice</text><path d=\"M0 432 H1120\" class=\"rule\"/><text x=\"0\" y=\"473\" class=\"h\">All along</text><a href=\"#/templates/claude-md\"><text x=\"128\" y=\"464\" class=\"b\">The project's notes</text><text x=\"128\" y=\"483\" class=\"s\">short, read every time</text></a><a href=\"#/research/enforce\"><text x=\"376\" y=\"464\" class=\"b\">Checks that run by themselves</text><text x=\"376\" y=\"483\" class=\"s\">instead of rules to remember</text></a><a href=\"#/templates/turned-down\"><text x=\"624\" y=\"464\" class=\"b\">What you turned down</text><text x=\"624\" y=\"483\" class=\"s\">in your own words</text></a><a href=\"#/templates/next\"><text x=\"872\" y=\"464\" class=\"b\">Where we are</text><text x=\"872\" y=\"483\" class=\"s\">one page for the next chat</text></a></svg><p class=\"key\"><i></i>needs you</p>"
};
