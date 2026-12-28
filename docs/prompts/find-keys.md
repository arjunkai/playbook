### Find keys that shouldn't be there (`find-keys`)
**When:** Before the first upload, and before anybody else gets the app. People also say: secret api key leak env security.

```text
Look for keys and passwords in {name}: in the code, in every version Git has kept, and in what the browser receives. Never show me one; say where it is and what it opens.

Move them into .env, and make saving a version fail when there is a key in it. Tell me which ones I have to replace, and where I press.
```
