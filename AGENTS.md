# RudraNāda publishing instructions

Before drafting, importing, editing, scheduling or publishing content, read [the editorial guidelines](docs/EDITORIAL_GUIDELINES.md) and [the brand guidelines](docs/BRAND_GUIDELINES.md). Apply them to every item, including automated batches, article enhancements, metadata and shared templates.

Before placing a draft in the publication queue, run `npm run editorial:check -- path/to/file.ts` with the actual changed files. Review the complete rendered copy and the table of contents. Resolve each warning in context. Before shipping, run `npm run build`. Document the sources checked, editorial decisions and any remaining uncertainty in the change description. Keep internal review notes out of published copy.

The calendar makes committed drafts public when their slot arrives, without another review or deployment. Treat scheduling as publication. Never add an unreviewed draft to the queue.
