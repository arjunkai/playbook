PB.start = {
 "line": "Guides and ready-made prompts for building your own apps with AI. Pick one and follow the steps. New to this? [Getting started](#/begin), or [see an app get built](#/examples/plant-log)",
 "ways": [
  {
   "icon": "hammer",
   "t": "Build a new app",
   "l": "Start from an idea",
   "to": "#/flow/build"
  },
  {
   "icon": "square-pen",
   "t": "Change or add something",
   "l": "In an app you already have",
   "to": "#/flow/change"
  },
  {
   "icon": "bug",
   "t": "Fix something broken",
   "l": "Find out why, then fix it",
   "to": "#/flow/fix"
  },
  {
   "icon": "palette",
   "t": "Make it look good",
   "l": "See real apps, then pick a design",
   "to": "#/flow/look"
  },
  {
   "icon": "shield-check",
   "t": "Test your app",
   "l": "Before other people use it",
   "to": "#/flow/check"
  },
  {
   "icon": "telescope",
   "t": "Research something",
   "l": "Get an answer with sources",
   "to": "#/flow/find"
  },
  {
   "icon": "moon",
   "t": "Let Claude work alone",
   "l": "Overnight, or while you're out",
   "to": "#/flow/night"
  },
  {
   "icon": "send",
   "t": "Pick up where you left off",
   "l": "In a new chat or on another computer",
   "to": "#/flow/hand"
  }
 ],
 "rules": [
  {
   "t": "Say what you want",
   "l": "Describe the result and why you want it, and let Claude work out how. It’s better at that than at guessing what you want."
  },
  {
   "t": "Use your real content",
   "l": "Real text, real pictures and real files work much better than a description of them."
  },
  {
   "t": "Get something you can click early",
   "l": "A rough version in an hour is worth more than a ten-page plan. You’ll know what you want when you see it."
  },
  {
   "t": "Decide how you’ll know it’s done",
   "l": "Use a test, a screenshot or a count. Don’t rely on Claude saying so."
  },
  {
   "t": "Check the whole app after a change",
   "l": "Follow it through to the final result. Everything that depends on the change has to be right too."
  },
  {
   "t": "Have someone else check it",
   "l": "It’s hard to see mistakes in something you made. That’s true for Claude too, so check in a new chat."
  },
  {
   "t": "Keep your notes short",
   "l": "Claude reads every line of them every time. If a test can check something, you don’t need a note for it."
  },
  {
   "t": "Some decisions are yours",
   "l": "Claude should ask you about taste, money and anything that goes public. It can decide the rest and tell you."
  }
 ],
 "need": "Let your AI use this playbook",
 "lead": "Copy one line, paste it into your AI, and say what you want. An AI that works in a folder on your computer, like Claude Code, can build with it. A chat in the browser, like ChatGPT, can help you plan, but give it {file} too.",
 "tools": "Any AI can read this. To build an app, it has to work in a folder on the person’s computer, the way Claude Code does.",
 "map": "<div class=\"stages\"><section class=\"st0\"><h3>Plan</h3><a href=\"#/flow/build/page\"><i>1</i><span><b>Describe your app</b>one page is enough</span></a><a href=\"#/flow/build/hard\"><i>2</i><span><b>Test the risky part</b>a rough version will do</span></a><a href=\"#/flow/build/real\"><i>3</i><span><b>Look at real apps</b>pick one you like</span></a></section><section class=\"st1\"><h3>Design</h3><a href=\"#/flow/build/content\"><i>4</i><span><b>Write the real text</b>no placeholder text</span></a><a href=\"#/flow/build/samples\"><i>5</i><span><b>Make three designs</b>and pick one</span></a><a href=\"#/flow/build/live\"><i>6</i><span><b>Build one working part</b>use it for two days</span></a></section><section class=\"st2\"><h3>Build</h3><a href=\"#/flow/build/type\"><i>7</i><span><b>Save the design</b>sizes, colors, buttons</span></a><a href=\"#/flow/build/map\"><i>8</i><span><b>List every screen</b>empty and error ones too</span></a><a href=\"#/flow/build/slice\"><i>9</i><span><b>Build the rest</b>one feature at a time</span></a></section><section class=\"st3\"><h3>Test</h3><a href=\"#/flow/build/fresh\"><i>10</i><span><b>Test it in a new chat</b>then in another one</span></a><a href=\"#/flow/build/new3\"><i>11</i><span><b>Watch people use it</b>three is enough</span></a><a href=\"#/flow/build/out\"><i>12</i><span><b>Share it</b>with a link</span></a></section><section><h3>The whole time</h3><a href=\"#/templates/claude-md\"><span><b>Project notes</b>Claude reads them every time</span></a><a href=\"#/research/enforce\"><span><b>Automatic tests</b>they run by themselves</span></a><a href=\"#/templates/turned-down\"><span><b>What you said no to</b>in your own words</span></a><a href=\"#/templates/next\"><span><b>Where things stand</b>one page for the next chat</span></a></section></div><svg class=\"whole\" viewBox=\"0 0 1120 502\" role=\"group\" aria-label=\"How an app gets built, in four stages: plan, design, build, test.\"><defs><marker id=\"wa\" viewBox=\"0 0 8 8\" refX=\"6\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M1 1l5 3-5 3\"/></marker></defs><g class=\"st0\"><text x=\"0\" y=\"53\" class=\"h\">Plan</text><a href=\"#/flow/build/page\"><rect x=\"128\" y=\"16\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"156\" cy=\"47\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"156\" y=\"51.5\">1</text><text x=\"180\" y=\"42\" class=\"b\">Describe your app</text><text x=\"180\" y=\"61\" class=\"s\">one page is enough</text></a><path d=\"M358 47 H374.6666666666667\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/hard\"><rect x=\"384.6666666666667\" y=\"16\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"412.6666666666667\" cy=\"47\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"412.6666666666667\" y=\"51.5\">2</text><text x=\"436.6666666666667\" y=\"42\" class=\"b\">Test the risky part</text><text x=\"436.6666666666667\" y=\"61\" class=\"s\">a rough version will do</text></a><path d=\"M614.6666666666667 47 H631.3333333333334\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/real\"><rect x=\"641.3333333333334\" y=\"16\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"669.3333333333334\" cy=\"47\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"669.3333333333334\" y=\"51.5\">3</text><text x=\"693.3333333333334\" y=\"42\" class=\"b\">Look at real apps</text><text x=\"693.3333333333334\" y=\"61\" class=\"s\">pick one you like</text></a></g><path d=\"M752.3333333333334 82 V94 Q752.3333333333334 102 744.3333333333334 102 H247 Q239 102 239 110 V118\" class=\"ln\" marker-end=\"url(#wa)\"/><g class=\"st1\"><text x=\"0\" y=\"163\" class=\"h\">Design</text><a href=\"#/flow/build/content\"><rect x=\"128\" y=\"126\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"156\" cy=\"157\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"156\" y=\"161.5\">4</text><text x=\"180\" y=\"152\" class=\"b\">Write the real text</text><text x=\"180\" y=\"171\" class=\"s\">no placeholder text</text></a><path d=\"M358 157 H374.6666666666667\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/samples\"><rect x=\"384.6666666666667\" y=\"126\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"412.6666666666667\" cy=\"157\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"412.6666666666667\" y=\"161.5\">5</text><text x=\"436.6666666666667\" y=\"152\" class=\"b\">Make three designs</text><text x=\"436.6666666666667\" y=\"171\" class=\"s\">and pick one</text></a><path d=\"M614.6666666666667 157 H631.3333333333334\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/live\"><rect x=\"641.3333333333334\" y=\"126\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"669.3333333333334\" cy=\"157\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"669.3333333333334\" y=\"161.5\">6</text><text x=\"693.3333333333334\" y=\"152\" class=\"b\">Build one working part</text><text x=\"693.3333333333334\" y=\"171\" class=\"s\">use it for two days</text></a></g><path d=\"M752.3333333333334 192 V204 Q752.3333333333334 212 744.3333333333334 212 H247 Q239 212 239 220 V228\" class=\"ln\" marker-end=\"url(#wa)\"/><g class=\"st2\"><text x=\"0\" y=\"273\" class=\"h\">Build</text><a href=\"#/flow/build/type\"><rect x=\"128\" y=\"236\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"156\" cy=\"267\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"156\" y=\"271.5\">7</text><text x=\"180\" y=\"262\" class=\"b\">Save the design</text><text x=\"180\" y=\"281\" class=\"s\">sizes, colors, buttons</text></a><path d=\"M358 267 H374.6666666666667\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/map\"><rect x=\"384.6666666666667\" y=\"236\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"412.6666666666667\" cy=\"267\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"412.6666666666667\" y=\"271.5\">8</text><text x=\"436.6666666666667\" y=\"262\" class=\"b\">List every screen</text><text x=\"436.6666666666667\" y=\"281\" class=\"s\">empty and error ones too</text></a><path d=\"M614.6666666666667 267 H631.3333333333334\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/slice\"><rect x=\"641.3333333333334\" y=\"236\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"669.3333333333334\" cy=\"267\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"669.3333333333334\" y=\"271.5\">9</text><text x=\"693.3333333333334\" y=\"262\" class=\"b\">Build the rest</text><text x=\"693.3333333333334\" y=\"281\" class=\"s\">one feature at a time</text></a></g><path d=\"M752.3333333333334 302 V314 Q752.3333333333334 322 744.3333333333334 322 H247 Q239 322 239 330 V338\" class=\"ln\" marker-end=\"url(#wa)\"/><g class=\"st3\"><text x=\"0\" y=\"383\" class=\"h\">Test</text><a href=\"#/flow/build/fresh\"><rect x=\"128\" y=\"346\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"156\" cy=\"377\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"156\" y=\"381.5\">10</text><text x=\"180\" y=\"372\" class=\"b\">Test it in a new chat</text><text x=\"180\" y=\"391\" class=\"s\">then in another one</text></a><path d=\"M358 377 H374.6666666666667\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/new3\"><rect x=\"384.6666666666667\" y=\"346\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"412.6666666666667\" cy=\"377\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"412.6666666666667\" y=\"381.5\">11</text><text x=\"436.6666666666667\" y=\"372\" class=\"b\">Watch people use it</text><text x=\"436.6666666666667\" y=\"391\" class=\"s\">three is enough</text></a><path d=\"M614.6666666666667 377 H631.3333333333334\" class=\"ln\" marker-end=\"url(#wa)\"/><a href=\"#/flow/build/out\"><rect x=\"641.3333333333334\" y=\"346\" width=\"222\" height=\"62\" rx=\"12\"/><circle class=\"no\" cx=\"669.3333333333334\" cy=\"377\" r=\"13\"/><text class=\"nt\" text-anchor=\"middle\" x=\"669.3333333333334\" y=\"381.5\">12</text><text x=\"693.3333333333334\" y=\"372\" class=\"b\">Share it</text><text x=\"693.3333333333334\" y=\"391\" class=\"s\">with a link</text></a></g><path d=\"M869.3333333333334 157 H903.3333333333334 Q913.3333333333334 157 913.3333333333334 147 V69 Q913.3333333333334 59 903.3333333333334 59 H875.3333333333334\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"925.3333333333334\" y=\"112\" class=\"s\">didn’t like it?</text><path d=\"M869.3333333333334 377 H903.3333333333334 Q913.3333333333334 377 913.3333333333334 367 V289 Q913.3333333333334 279 903.3333333333334 279 H875.3333333333334\" class=\"ln\" marker-end=\"url(#wa)\"/><text x=\"925.3333333333334\" y=\"332\" class=\"s\">feedback</text><path d=\"M0 432 H1120\" class=\"rule\"/><text x=\"0\" y=\"473\" class=\"h\">The whole time</text><a href=\"#/templates/claude-md\"><text x=\"128\" y=\"464\" class=\"b\">Project notes</text><text x=\"128\" y=\"483\" class=\"s\">Claude reads them every time</text></a><a href=\"#/research/enforce\"><text x=\"376\" y=\"464\" class=\"b\">Automatic tests</text><text x=\"376\" y=\"483\" class=\"s\">they run by themselves</text></a><a href=\"#/templates/turned-down\"><text x=\"624\" y=\"464\" class=\"b\">What you said no to</text><text x=\"624\" y=\"483\" class=\"s\">in your own words</text></a><a href=\"#/templates/next\"><text x=\"872\" y=\"464\" class=\"b\">Where things stand</text><text x=\"872\" y=\"483\" class=\"s\">one page for the next chat</text></a></svg>"
};
