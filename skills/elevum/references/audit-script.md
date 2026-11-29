# Optional visual evidence collector

Requires Node.js 20+ and Playwright with Chromium installed. No dependency is required to use the skill itself. Ask before installing anything. For an isolated audit, copy `scripts/visual-audit.mjs` into a temporary folder, then run there:

```bash
npm init -y
npm install --save-dev playwright
npx playwright install chromium
node visual-audit.mjs http://localhost:3000 ./audit-output 5
```

Start the target site separately. The output directory must not already exist; use a fresh name each run. The script captures desktop, mobile and mobile reduced-motion screenshots plus JSON with sampled scroll positions, page errors, HTTP status and possible horizontal overflow. It does not automate login, use credentials, upload results, record video, measure Core Web Vitals or certify accessibility. It uses actual browser screenshots but cannot replace interaction tests or human visual critique. Use only authorized pages; captures may contain sensitive content. Do not commit private output. For dynamic layouts inspect scroll mismatch warnings and manually capture missed states. Use separate DevTools/Lighthouse and field-data checks if appropriate.
