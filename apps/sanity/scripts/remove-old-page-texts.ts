/* One-off: removes the old "copy-<page>" page-text documents (one field per
   text), which pushed the dataset over Sanity's limit of 2,000 field names.
   Their texts are re-imported as pageText documents by `pnpm seed:copy`.
   Run from apps/sanity:  npx sanity exec scripts/remove-old-page-texts.ts --with-user-token */
import {getCliClient} from 'sanity/cli'

async function main() {
  const client = getCliClient({apiVersion: '2024-10-01'})
  const ids = await client.fetch<string[]>(`*[_id match "copy-*" || _id match "drafts.copy-*"]._id`)
  if (!ids.length) {
    console.log('No old page-text documents left.')
    return
  }
  const tx = client.transaction()
  for (const id of ids) tx.delete(id)
  await tx.commit()
  console.log(`Removed ${ids.length} old page-text documents.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
