# Brand Advantage

Brand Advantage by More & Other. A strategist sets up a case, collects and codes evidence across a brand and its competitors, compares them, and gets a strategic read: a short answer and a few findings, each with its evidence, a move and a test.

This repository is the hosted version. It is a private beta build and has not had an independent security review. Do not put client data in it until it has.

## How it is put together

| Part | Where | What it does |
| --- | --- | --- |
| Client | `client/src` | The engine (`core.js`), the demo case (`fixture.js`) and the screens. Plain JavaScript, assembled into one page by `scripts/build-client.mjs`. |
| Homepage | `src/app/page.tsx` | The public front page at `/`. |
| Server | `src/app` | Next.js. Sends the app (at `/app`) only to signed-in users, and provides the storage, AI and sign-in routes. |
| Browser adapter | `src/lib/shim.ts` | Connects the client's storage, AI and download hooks to this server. |
| Database | `supabase/migrations` | Workspaces, cases, evidence and AI usage, with row-level security. |

The server reads and writes as the signed-in user with the public Supabase key. There is no service key in the app, so the row-level security policies are what separate one workspace from another.

AI calls go from the server to the Claude API. The key never reaches the browser. Every draft is checked in the client before it is shown: quotes must match the evidence and figures must appear in it.

## Set up

1. **Supabase.** Create a project (choose a UK or EU region). In the SQL editor, run `supabase/migrations/0001_init.sql`. Under Authentication, set the Site URL to the app's address and add `<address>/auth/callback` to the redirect URLs.
2. **Vercel.** Import this repository as a project. Add the environment variables from `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase, Settings, API.
   - `BA_ALLOWED_EMAILS`: the addresses allowed to sign in, separated by commas. Access is closed until this is set.
   - `ANTHROPIC_API_KEY` from the Claude Console. Without it the app runs with AI drafting switched off.
3. Deploy, open the address, and sign in with an allowed email.

## Run it locally

```
npm install
BA_DEV_NO_AUTH=1 npm run dev
```

`BA_DEV_NO_AUTH=1` skips sign-in and keeps data in memory. It is ignored in production builds.

```
npm test          # engine tests
npm run typecheck
python3 test/hosted_e2e.py   # browser walkthrough against a local server (needs Playwright)
```

## Known gaps

- One workspace per person. No invitations, roles or client access yet.
- No billing.
- No live data connections. Evidence comes in by paste, upload or CSV.
- Images are stored inside the evidence record, which limits their size.
- The AI limit is a simple daily count per person.
- No independent security review, no terms, no privacy policy.
