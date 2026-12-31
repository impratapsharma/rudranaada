# Writing and publishing for RudraNāda

Use this checklist for articles, epic guides, dictionaries, translations, festival pages, songs, captions, search descriptions and automated drafts. Read it before writing. Apply it again after rendering.

## Before drafting

- Write down the question a visitor came to answer. For a festival, give the date and region early. For a prayer, put the text and language choices within reach. For an episode, establish who is present, where they are and what has happened.
- Identify the edition, chapter or verse you checked. Record that information in the working notes. Credit a particular interpretation to its commentator or tradition. Distinguish Valmiki, later retellings and local practice where they differ. Preserve uncertainties and disagreements.
- Verify dates, kinship, names, places and direct speech. Never invent a quotation, private thought or motive. Check Sanskrit and transliteration against the source. Mark translations and paraphrases accurately. If a detail cannot be verified, omit it or state the uncertainty.
- Check existing pages for a fuller account. Link to the relevant passage and avoid publishing another introduction with the same opening.

## Plain English for stories

Write as if you were telling the story to a family member who has never heard it. Check a paragraph by asking what happened, who did it and why. If a child would need you to translate your English into simpler English, rewrite it.

- Begin with the person or place. Write “King Dasharatha ruled Kosala. His capital was Ayodhya.” Avoid “The poet takes us into Ayodhya.”
- When it matters whose account you are using, name Valmiki, Vyasa or the actual author. For example, “Valmiki describes the city’s wide roads, busy markets and workshops.” Check that attribution. Never replace every occurrence of “poet” with one name.
- Use everyday verbs. “The ministers would punish even their own sons if they broke the law” is clearer than “They could investigate a charge even when it concerned their own sons.”
- Explain who people are when they first appear. Repeat the name when “he” or “she” could refer to two people. Explain an unfamiliar term where it appears, such as “payasa, a sweet milk pudding”.
- Give each sentence one main job. Keep cause and effect together. Combine short fragments when they sound choppy. Preserve the telling details, the source’s meaning and the order of events.
- Read the entire section, including its summary and the link to the next scene. Remove commentary about how the author guides the reader. Keep differences between traditions clear. Put technical notes about editions in the sources.

## Writing the page

Use plain English. Read the opening aloud. A child should be able to follow the events, and a returning reader should be able to find a particular passage.

| Avoid | Prefer |
| --- | --- |
| One story, heard twice | Sita tells Anasuya about her wedding |
| The sound that empties the hut | Maricha imitates Rama’s cry for help |
| Breakfast before the briefing | The rakshasas wake Kumbhakarna |
| One weapon, one opponent | Why Karna used the Vasavi Shakti against Ghatotkacha |
| This exchange invites the reader to reflect on duty. | Bharata asks Rama to return. Rama says he still owes their father fourteen years in exile. |

- Read the contents list on its own. Use names, events and precise questions. Keep a vivid detail when it identifies the scene. “Rama asks the trees” works. Avoid riddles, vague pronouns, balanced slogans and modern office humour in sacred narratives.
- Show what a person did and what followed. Give the reason when the text supplies it. Avoid strings of dramatic fragments, repeated three-part lists, forced oppositions and stock praise. No word is automatically wrong in every setting.
- Cut repeated plot summaries and sentences that explain what the reader should feel. Let an episode end with the action or words that complete it. Explain a philosophical disagreement with the competing arguments and their sources.
- Keep research notes, SEO advice, instructions to writers, workflow descriptions and placeholders out of reader copy. Put edition details and citations in the existing source panel. Explain a material difference in the text where a reader first needs it.
- Preserve source language, metre, quotations and meaningful repetition in hymns. Never paraphrase sacred text to clear a style warning.

## Before scheduling or publishing

1. Check every title, description, opening, caption, FAQ and cross-link, including text added by templates. Compare neighbouring pages. Look for repeated sentence endings and names replaced by teasers.
2. Run `npm run editorial:check -- lib/example-article.ts` with the actual changed paths. Run `npm run editorial:check` for the full source scan. Fix every blocker. Read each review prompt in context. Record a short reason in the review if the wording belongs in a quotation, a precise contrast or a source note.
3. Run `npm run build`. Inspect the rendered article and contents list at narrow and wide widths. Check verse rendering, anchors, caption accuracy, internal links, source panels and the scheduled time in IST. Recheck the public page after release.
4. Record the edition or references checked, unresolved questions and the checks performed in the pull request or commit notes. Apply the same checks to every queued article before registering it in lib/editions.ts. Scheduled pages can become public without a new build.

The build checks source literals in app, components, data and lib, including future articles. Explicit drafting remnants fail the build. Stylistic matches are review prompts. Use `--strict` on selected paths to fail on prompts during revision. Dynamic text, facts, tone, translated text and additions after build still need human review. Software cannot certify authorship or accuracy.
