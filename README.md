# Anil Kumar’s portfolio

A static portfolio built with Vite, React, TypeScript, Tailwind CSS, and Motion. The production build renders the page to HTML and adds client-side interactions. The agent console replays four scripted runs in the browser.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The build writes the complete site to `dist/`, including the prerendered page, resume, Open Graph image, and `llms.txt`. The generated page metadata and agent-readable summary use the same content as the site.

## Test

```sh
npm test
npx playwright install chromium
npm run build
npm run test:e2e
```

Set `PORTFOLIO_CHROME` to the path of an installed Chrome binary to use it with the browser tests. The suite covers replay sequencing, filtering, keyboard navigation, clipboard feedback, reduced motion, theme persistence, accessibility scans, and required static files.

## Deploy to Surge

```sh
npm run build && surge dist anilkb.surge.sh
```

## Edit content

Update [src/content.ts](src/content.ts) to change the copy, links, project diagrams, experience, or console scripts. Replace `public/Anil-Kumar-AI-ML-Engineer.pdf` and `public/media/og-anil.jpg` when you refresh the resume or share image.

The console consumes the `AgentProvider` interface in `src/replay.ts`. To connect it to a serverless endpoint later, pass a provider that returns the replay response for a question and forwards the supplied abort signal to its request.

## Add metrics and screenshots

- Graph RAG and the chatbot platform would benefit from retrieval quality on a named evaluation set and measured response latency.
- The federated IDS can show a per-dataset macro F1 or false-positive rate, plus the number of clients and rounds used.
- Add held-out, time-ordered forecast error for stock prediction and evaluation results for interview coaching and the security guide.
- Add a Graph RAG retrieval trace, a MasterPlay sample report that shows its fallback decision, and an approved dashboard screenshot for the on-prem deployment.
- Add the direct MasterPlay repository and LeetCode profile URLs when available. MasterPlay currently links to the GitHub profile.
- Interview Coaching Bot, Personal Security Guide, and First portfolio link to archived images. Update their `link` entries in `src/content.ts` if you have public repositories or live demos.
