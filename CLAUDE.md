# Working rules for this repository

These apply to every change, in every session.

1. **Never push to `main`.** Work on a branch named for the change, for example `fix/sign-in-redirect`.
2. **Every branch gets a Vercel preview.** Push the branch, then give the preview address and say what to check.
3. **Wait for approval.** Only merge to `main` after the user has checked the preview and said so. Merging is what goes live.
4. **Run the checks first:** `npm test`, `npm run typecheck`, and `npm run build` must pass before a branch is pushed.
5. **Database changes** are new numbered files in `supabase/migrations/`. Never edit a migration that has already been run. Say clearly which file the user must run in Supabase.
6. **Environment variables** are set by the user in Vercel. Say which ones are needed, and that a redeploy with the build cache off is required.
7. **Never put secrets in the repository,** in commits, or in chat.
8. Commit messages end with the co-author line and session link used in earlier commits.
