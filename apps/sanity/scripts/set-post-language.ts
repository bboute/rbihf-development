/* One-off: news posts without a language become English articles.
   Run from apps/sanity:  npx sanity exec scripts/set-post-language.ts --with-user-token */
import {getCliClient} from 'sanity/cli'

async function main() {
  const client = getCliClient({apiVersion: '2024-10-01'})
  const ids = await client.fetch<string[]>(`*[_type == "post" && !defined(language)]._id`)
  if (!ids.length) {
    console.log('All news posts already have a language.')
    return
  }
  const tx = client.transaction()
  for (const id of ids) tx.patch(id, (p) => p.set({language: 'en'}))
  await tx.commit()
  console.log(`Set ${ids.length} post(s) to English: ${ids.join(', ')}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
