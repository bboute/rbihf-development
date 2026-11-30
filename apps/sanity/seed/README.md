# Website content seed

`page-copy.ndjson` holds the starting content for the new website:

- every text on the website as a `pageText` document (id `text-<page>-<key>`),
  in Dutch, French and English (the Dutch and French are drafts to review);
- the 15 FAQ questions as `faqItem` documents ("Questions (FAQ)").

Texts are separate small documents with the same few fields, so the dataset
stays far below Sanity's limit of 2,000 distinct field names.

Load it once into the `production` dataset (after deploying the studio):

    cd apps/sanity
    pnpm seed:copy

`--missing` only creates documents that don't exist yet, so running it again
never overwrites what editors have already changed in the studio.
