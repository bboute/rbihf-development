# Website content seed

`page-copy.ndjson` holds the starting content for the new website:

- one `copy-<page>` document per page ("Page texts & photos"), with every text
  in Dutch, French and English (the Dutch and French are drafts to review);
- the 15 FAQ questions as `faqItem` documents ("Questions (FAQ)").

Deploy the studio first so Sanity knows these document types, then load the
seed once into the `production` dataset:

    cd apps/sanity
    npx sanity login      # once, if not logged in
    npx sanity deploy
    pnpm seed:copy

`--missing` only creates documents that don't exist yet, so running it again
never overwrites what editors have already changed in the studio.
