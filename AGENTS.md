# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Selected visual direction

- Recreate `reference/selected-dark-direction.png` as the source of truth.
- Preserve the near-black editorial canvas, large exposure forecast story, restrained electric-blue data accent, small coral risk accent, glassy graphite panels, and spacious Apple-inspired hierarchy.
- Use the verified 16-work public-opinion dataset from 2026-08-03; keep public metrics distinct from modeled exposure estimates.

## Evidence and reporting preferences

- The negative-post leaderboard and cross-platform bubble map must contain only concrete, directly openable external posts. Search-result pages, official posts, Tingchaoge-owned hall accounts, anchor clips, and fan-support works do not count as negative posts.
- Internal hall works may appear only as background event sources when they are the object of an external attack; never include them in external negative-post totals.
- Keep an explicit search matrix for both comprehensive and latest results, including 良子 × 听潮阁, 乔碧萝 × 听潮阁, and their related 语音厅 / 外貌 / 肥胖 / 猪男 / 露脸 / 皮套 terms.
- Expand each search topic as a semantic keyword family rather than relying on one literal query: combine brand/hall/anchor entities with appearance insults, AI pig-head memes, singing criticism, originality disputes, fan-protection conflict, minor-protection concerns, and governance/inaction language. A post enters the ledger only when its content, comments, author context, or referenced subject provides a verifiable Tingchaoge relationship.
- Separate current-window evidence from historical context. For each newly found candidate, verify the concrete post URL, publication time, author, visible engagement fields, negative thesis, and Tingchaoge relationship before mapping it into both the bubble chart and the bottom evidence library.
- Whenever the verified evidence ledger grows, recalculate every dependent headline number together: scenario exposure forecasts, public-interaction totals, comments, negative impact share, chart labels, and methodology notes. Show the sample delta and keep exposure explicitly modeled rather than presenting it as platform playback.
- For hall-governance incidents, reconstruct the full stakeholder chain from content trigger and external attack through harm spillover, response visibility, fan expectations, public complaints, and brand consequences. Distinguish an original management quote from fan retelling; an unlocated source quote may be analyzed as a live community narrative but never written as a verified company promise.
- Place an incisive report headline and a clickable cross-platform bubble map near the beginning. For the bubble map, x is publication time, y is exact public interaction magnitude on a log scale, color identifies platform, diameter maps comment count, and click opens the exact post.
- Never expose broad keyword-search URLs in the public report. Canonicalize verified Xiaohongshu notes to `/explore/{id}`, Douyin works to `/video/{id}` or `/note/{id}`, and Weibo posts to their concrete status URL. Keep unlocated search leads internal only.
- The current venue-risk module intentionally excludes 凌音. Use a 2+1 layout for 群星之约, 礼厅, and the full-width 品牌总盘 synthesis card.
