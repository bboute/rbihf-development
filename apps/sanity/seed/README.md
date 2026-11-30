# Website content seed

`page-copy.ndjson` holds the starting content for the new website:

- one document per website page (id `page-<page>`) with all its texts in
  Dutch, French and English (the Dutch and French are drafts to review);
- the 15 FAQ questions as `faqItem` documents ("Questions (FAQ)").

Texts are stored as an array of {_key, nl, fr, en} items, so every page uses
the same few field names and the dataset stays far below Sanity's limit of
2,000 distinct field names.

Load it once into the `production` dataset (after deploying the studio):

    cd apps/sanity
    pnpm seed:copy

`--missing` only creates documents that don't exist yet, so running it again
never overwrites what editors have already changed in the studio.
