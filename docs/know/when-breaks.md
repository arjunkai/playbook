# Find out first when it breaks
New features can break old ones without anyone noticing. In 100 projects of about eight months each, 18 of 20 AI models broke something old in at least half of them.

- Have one test that does the app’s main job all the way to the result, every time you save a version.
- Don’t hide errors. Show a short message on the screen and put the details in a log file, without any passwords.
- If other people use it, a service can email you when it’s down (UptimeRobot) or has an error (Sentry). Both have a free plan.
- Add a link in the app: “Something wrong? Write to me.”

Prompts: Tell me when it breaks (`tell-me-first`)

Common mistake: Thinking the app works because the tests pass. They only cover what worked before.

When it can be skipped: Only you use it. Keep the log file.

Rests on: `old-breaks`
