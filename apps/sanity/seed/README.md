# Page texts seed

`page-copy.ndjson` holds one `copy-<page>` document per website page, with every
text in Dutch, French and English (the Dutch and French are drafts to review).

Load it once into the `production` dataset:

    pnpm --filter sanity seed:copy

`--missing` only creates documents that don't exist yet, so running it again
never overwrites texts editors have already changed in the studio.
