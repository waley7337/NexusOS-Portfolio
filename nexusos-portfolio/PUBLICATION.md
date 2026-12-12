# Publishing the portfolio: full and public versions

The portfolio builds in two versions from the same code.

| | Full version (primary showcase) | Public version (fallback) |
|---|---|---|
| Build | `npm run build:full` → `dist-full/` | `npm run build` (or `build:public`) → `dist/` |
| Local preview | `npm run preview:full` → http://127.0.0.1:4303 | `npm run preview` |
| DispoMonster | Screenshots, 163 s walkthrough with EN/DE/FR captions and chapters, five architecture diagrams (system, security implemented, security **proposed**, availability engine, migrations), engineering case-study PDF | Full engineering and architecture text, progress evidence, flow diagrams and security lists; media replaced by a "screens on request" card |
| NexusOS, Ghost Protocol | Identical in both versions: screenshots, architecture and security diagrams, documents, walkthrough videos |

The DispoMonster media lives in `private-media/dispomonster/{images,videos,documents}`. That folder is
gitignored and vercelignored, so no commit, clone, CI run or Git-triggered Vercel deployment can contain it.
The public build fails if any of it reaches `dist/` by another route.

## Until Applify GmbH approves

- Vercel keeps building the public version (no environment variable set).
- Use the full version locally, in screen-shares, and in private Upwork drafts only.

## After Applify's written approval

The GitHub repository is **public**: committing the media publishes it on GitHub as well as on the site.
Do this only once the approval covers both, and covers naming Applify GmbH alongside the material.

1. Record the approval (who, date, scope: screenshots, video, diagrams, PDF, the Applify name).
2. Remove `private-media/` from `.gitignore` and `.vercelignore`, and commit `private-media/dispomonster/`.
3. In Vercel → Project → Settings → Environment Variables, set `PORTFOLIO_DISPOMONSTER_MEDIA=approved`
   for Production (and Preview if wanted).
4. Run `npm test` and `npm run build:full` locally, then merge to `main` so Vercel builds the full version.
5. Check the deployment: the DispoMonster video plays with captions, the diagrams and the PDF open, and
   the "screens on request" card is gone.

Rolling back to the public version: unset the variable in Vercel and redeploy. (Files already published
remain in Git history; that is why step 2 waits for approval.)

## Demo accounts

The NexusOS and Ghost Protocol demo credentials are published on purpose in both versions so visitors can
sign in. See the demo security review for account isolation and recommended hardening.
