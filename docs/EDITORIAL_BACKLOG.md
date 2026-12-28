# Automatic releases from 25 December 2026

The only future queue is lib/editions.ts on main. Never requeue a recovery manuscript from an old branch. On each fresh request the server uses its own clock to reveal reviewed entries whose publishedAt has arrived. From 28 December through 4 January there is a commissioned editorial sprint: two articles per day, with the existing 29 December 08:00 Gita release preserved. All 16 slots are explicit in lib/calendar.ts. The alternate-day 08:00 IST cadence resumes 6 January 2027. Always use firstUnfilled from the production endpoint rather than estimating slots. Keep past entries in editions.ts. Do not register scheduled items in lib/content.ts. Ready assets in public are accessible by direct path in advance.

The commissioned reference guides use a shorter answer-first editorial format with individually sourced passages, one purposeful local reference visual (and tables where useful), and expandable edition notes. No FAQ padding is required. This is scoped to the commissioned sprint; the regular long-form queue retains its original checks.

## Refill one article

1. Read /api/publication-status on rudranaada.com. Target seven consecutive future slots. Read firstUnfilled in UTC and convert to IST. If a past slot is missing, report it and arrange a separate current release without backdating. Compare slugs and intent with /articles and all entries in lib/editions.ts.
2. Choose the first suitable unused topic or an original evergreen question. Ideas include the Yaksha’s lake and Nakula, why Hanuman gives Rama’s ring to Sita, Gita 2.14 on endurance, Markandeya’s vision of the child on the banyan leaf, the dialogue of Gargi and Yajnavalkya, and the bridge in the Yuddha Kanda. Verify the actual primary text. Check Sringeri first wherever relevant. Separate scripture, commentary, regional tradition and reflection. Preserve the devotional tone.
3. Copy the exact file format in lib/nachiketa-article.ts with a new identifier and JSON object, unique slug, dated references, byline Pratap Sharma, SEO metadata, In brief, 3–5 key takeaways, two working internal links, 1,800–2,800 words including seven FAQ answers of 40–100 words apiece. Set publishedAt to the exact firstUnfilled future IST timestamp from the production status endpoint. Never set a past date or mark an unfinished article ready.
4. Save an original hero and two explanatory images to public/images/articles/<slug>/ with alt text, captions and a matching data/article-visuals/<slug>.json manifest. Use real local images or original standalone 1280x720 SVG teaching diagrams exceeding 2,000 bytes. No scripts, external assets or paid API. Add one named import and append the identifier in lib/editions.ts. Match existing spacing for the build check.
5. Use a branch off current main. Run npm run build or verify the exact Vercel preview reaches READY. This runs calendar, manuscript, image and Next.js checks. Promote only that tested commit, fast-forward only. Check Vercel production READY and confirm firstUnfilled advanced on production. An unpublished article must stay out of the index, sitemap and RSS and give a 404 on its direct route. Save unfinished work on the draft branch and resume it next run.
6. After release run node scripts/check-release.mjs. It checks the expected production URL, markup, listing, author, homepage, RSS, sitemap and image responses, and reports low stock separately. An automation completion or build alone does not establish publication. The public status endpoint describes the deployed queue only.

## History before automatic releases

23 December was a late recovery with Bhagavad Gita 9.26. Older manual recovery records below are historical, including the obsolete queue. Do not use them as the next assignment.

# RudraNāda publishing ledger and editorial backlog

Last updated: 2026-12-17 IST.

## Recovery completed on 2026-12-03

Three missed publication slots (29 November, 1 December, 3 December) were recovered with new articles published on the actual date, with production URLs verified. Release commit: c44dddb8b39a2bddc8a0e934cd6c6d467d41817c. Vercel production deployment: dpl_Cr4NNimeDdDE8NUfxMh3YF1dQZW9, READY.

| Live article | Status | Visuals |
| --- | --- | --- |
| /articles/mahishasuramardini-devi-mahatmya-story-meaning | LIVE, verified, 7 FAQs | 1 hero + 2 inline SVG |
| /articles/annapurna-devi-stotram-meaning-food-wisdom | LIVE, verified, 7 FAQs | 1 hero + 2 inline SVG |
| /articles/mahamrityunjaya-mantra-meaning-rigveda-tryambakam | LIVE, verified, 7 FAQs | 1 hero + 3 inline SVG |

These are ALREADY PUBLISHED. Do not select them again as candidates. Their draft manuscripts remain in git history. All 10 images returned HTTP 200 image/svg+xml on the production host; pages, social previews, sitemap, article listing and RSS included these articles.

The 28 November recovery already published three DIFFERENT articles (Gita 6.35, Vibhishana Sharanagati and Damodara Lila). Do not count them again or backdate.

## Archived December 3 topics, all released on December 7

No additional fully prepared manuscripts currently exist after today's recovery. Do not falsely describe topic seeds as ready drafts.

1. Bhagavad Gita 12.13–14, qualities of a devotee. Separate from published 2.47 and 6.35. Verify Sringeri and classical commentaries first.
2. Dhruva's tapas and Vishnu's blessing. Primary Bhagavata Purana book 4, check the exact chapter and Sringeri material before writing.
3. Bhishma's Vishnu Sahasranama teaching to Yudhishthira in Mahabharata Anushasana Parva. Different intent from RudraNāda's existing full stotra translation page. Verify Sringeri's Sahasranama teaching.

For each future candidate save the ENTIRE 1,800–2,800-word researched manuscript and verified Sanskrit/source notes, seven FAQs, unique SEO title/slug, actual 1280x720 hero SVG or approved WebP, two or more actual inline images and manifest into the dedicated editorial-backlog branch. Only call the candidate READY after preview build and image checks pass.

## Publishing definition of DONE
- source-first scripture and devotional review passed
- real hero plus 2+ distinct inline assets and unique alt text
- build and image checks passed
- main publication index updated
- deployment for exact commit is READY
- production page and image paths HTTP 200; H1/title/description/canonical/FAQ/author/references/internal links/index/RSS/sitemap and OG/Twitter media verified
- report exact live URL with actual date, no invented asynchronous completion

## Scheduled task failure diagnosis
The automation for Dec 3 ran ~53 seconds and returned 'Publishing slot missed' but recorded its run as completed. This is NOT publication success. Its previous 15,458-character prompt included stale one-time overrides and lacked a durable executable draft queue. The prompt was shortened on Dec 3 to prioritize execution, reuse backlog and image production. Environment selection remains inherited, not explicitly Work; task prompts cannot force a model/mode. If this prevents execution, report the specific capability missing and preserve progress rather than running audit-only.

## December 7 recovery batch (published December 7; previously verified live)
- bhagavad-gita-12-13-14-qualities-of-a-devotee: manuscript (1859 words), 7 FAQs, 3 local original SVG assets and manifest prepared. Previously verified live; do not republish.
- dhruva-story-tapas-vishnu-pole-star: manuscript (1933 words), 7 FAQs, 3 local original SVG assets and manifest prepared. Previously verified live; do not republish.
- vishnu-sahasranama-origin-bhishma-yudhishthira: manuscript (1939 words), 7 FAQs, 3 local original SVG assets and manifest prepared. Previously verified live; do not republish.

## December 17 recovery
Five slots (December 9, 11, 13, 15, 17) missed without new commits or ready drafts. bhagavad-gita-18-66-sarva-dharman-parityajya-meaning (2026 body words, 7 FAQs, 3 original SVGs) registered on the recovery branch. Published December 17 on production commit 4d1a60e342ba419ab89f2a1587195189fad0d6c8, deployment dpl_HCH34n3Sv19b8hKgrhPWoUff69R5 READY. Article, all three SVGs, article listing and sitemap verified HTTP 200; canonical, title, description, author, visible FAQ, OG/Twitter metadata verified. FAQPage schema was not present. RSS verified. Four missed slots remain; no other ready drafts identified.

## Copy review for every scheduled release

Write in plain Indian English. Start with a named person doing something, a particular line from the text, or a question the article actually answers. Use familiar Sanskrit terms with a brief explanation. Read the title, description, opening and headings aloud in a final edit. Cut forced philosophy, slogans, false contrasts, stock invitations to go deeper, dramatic fragments, repeated summaries and generic moral lessons. Show where scripture, commentary, local custom and musical interpretation differ through specific examples. Put editorial process notes in Sources. Keep original verse wording and references intact. Give every FAQ its own useful answer.
