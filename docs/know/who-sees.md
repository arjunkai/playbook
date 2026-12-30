# Logins and privacy
You need these as soon as other people can reach your app online. Of 200 apps built with AI and put online, 64 in 100 let people get to things that weren’t theirs.

- For a few people you know, put a ready-made login in front of the whole app, like Cloudflare Access (free for up to 50).
- For lots of people, use a ready-made login inside the app, like Google’s or Supabase’s. Never let AI make up its own.
- Test it signed out, in a private window, and then as two different people.

Prompts: Who can see what? (`who-sees-p`)

Common mistake: Hiding a button and thinking that keeps people out.

When it can be skipped: Only you use it, and it isn't online.

Rests on: `not-theirs`
