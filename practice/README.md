# Practice project for the Playwright chapters

A small practice website (sign-in page, product dashboard, users API) and a
Playwright Test project with every example from Chapters 17–23, the `page.evaluate` examples from Chapter 15, and Appendix C.

```bash
cd practice
npm install
npx playwright install chromium
npx playwright test          # starts the practice server automatically
npx playwright show-report
npm run typecheck            # tsc --noEmit
npm run serve                # browse the site at http://localhost:3000/practice/login.html
```

- Valid login: `qa@test.io` / `correct-password`
- `tests/solutions/` holds the solutions to the chapters' "Try it" tasks, named by chapter number (e.g. `ch19.spec.ts`).
- The API keeps data in memory; restarting the server resets it.
- Requires Node.js 22.13 or later (the database test uses `node:sqlite`). No CI is configured, and nothing runs on GitHub.
