# RudraNāda editorial recovery queue — 3 December 2026

## Verified publication deficit
The recurring job ran November 29, December 1 and December 3 without producing any new live article. The 28 November release shipped three earlier recovered manuscripts; count those once only. Exactly three subsequent publishing slots require recovery.

## Three completed candidates (draft branch)
- Mahishasuramardini — `mahishasuramardini-devi-mahatmya-story-meaning`. Primary: Devi Mahatmya 2–4; Śṛṅgeri Sharannavaratri and the 2016 Chamundeshwari discourse. Article, original featured SVG and two inline SVGs, visual manifest. Editorial review: source distinction checked, especially 10.5 belonging to Shumbha, not Mahishasura. Next: preview build, publish, production checks.
- Annapurna Devi — `annapurna-devi-stotram-meaning-food-wisdom`. Primary: Annapurna Stotram in Kanchi's published text; Śṛṅgeri Tattvaloka and Annapoorna alankara at Śṛṅgeri. Article, original featured SVG and two inline SVGs, visual manifest. Editorial review: separate traditional Shiva story from exact hymn, avoid unverified verse count. Next: preview build, publish, production checks.
- Mahamrityunjaya Mantra — `mahamrityunjaya-mantra-meaning-rigveda-tryambakam`. Primary: Rigveda 7.59.12; Śṛṅgeri Tattvaloka and New Delhi branch's worship records. Article, original featured SVG and three inline SVGs, visual manifest. Editorial review: Vedic text vs later ritual prefaces and health claims separated. Next: preview build, publish, production checks.

## Publishing rules
Do not call a slot successful on a scheduled-task completion, git push, or Vercel READY alone. Verify the production H1, metadata, canonical, 7 FAQ, real 16:9 featured image, 2+ in-body images (HTTP 200 and image MIME), sitemap and internal links. Log a release only once the final URL passes. Restart from this queue rather than redoing topic research.

## Future backlog seeds (not yet manuscripts)
1. Bhagavad Gita 12.13–14, qualities of a devotee — compare Śṛṅgeri Gita exposition and Śankara's commentary; avoid 2.47 and 6.35 overlap.
2. The story of Dhruva and the meaning of his tapas — Bhāgavata fourth skandha, check Śṛṅgeri teachings before manuscript.
3. Vishnu Sahasranama origin in Anushasana Parva — avoid cannibalization with existing stotra translation hub, focus on Bhishma-Yudhishthira dialogue.

Maintain three ready drafts on this branch after release, not three empty topics.
