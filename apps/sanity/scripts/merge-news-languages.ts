/* One-off: news is one article with a tab per language again. Removes the
   "language" field that per-language articles used and the translation links
   the plugin created. Run from apps/sanity:
   npx sanity exec scripts/merge-news-languages.ts --with-user-token */
import {getCliClient} from 'sanity/cli'

async function main() {
  const client = getCliClient({apiVersion: '2024-10-01'})
  const withLanguage = await client.fetch<string[]>(`*[_type == "post" && defined(language)]._id`)
  const links = await client.fetch<string[]>(`*[_type == "translation.metadata"]._id`)
  const tx = client.transaction()
  for (const id of withLanguage) tx.patch(id, (p) => p.unset(['language']))
  for (const id of links) tx.delete(id)
  if (withLanguage.length || links.length) await tx.commit()
  console.log(`Cleaned ${withLanguage.length} article(s) and ${links.length} translation link(s).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
