/* One-off: page texts move from one small document per text (pageText) into
   the page's own document (page-<page>), where they are edited as a form with
   a language switch. Keeps every text and translation, then removes the
   pageText documents. Run from apps/sanity:
   npx sanity exec scripts/texts-into-pages.ts --with-user-token */
import {getCliClient} from 'sanity/cli'

type Row = {_id: string; page: string; key: string; order?: number; text?: {nl?: string; fr?: string; en?: string}}

async function main() {
  const client = getCliClient({apiVersion: '2024-10-01'})
  const rows = await client.fetch<Row[]>(`*[_type == "pageText"] | order(page asc, order asc){_id, page, key, order, text}`)
  if (!rows.length) {
    console.log('No separate page texts left; nothing to move.')
    return
  }
  const byPage = new Map<string, Row[]>()
  for (const r of rows) byPage.set(r.page, [...(byPage.get(r.page) ?? []), r])

  const tx = client.transaction()
  for (const [page, list] of byPage) {
    const id = `page-${page}`
    const texts = list
      .filter((r) => !r._id.startsWith('drafts.'))
      .map((r) => ({_key: r.key, _type: 'pageTextItem', nl: r.text?.nl, fr: r.text?.fr, en: r.text?.en}))
    tx.createIfNotExists({_id: id, _type: 'pageSettings', page})
    tx.patch(id, (p) => p.set({texts}))
    console.log(`${page}: ${texts.length} texts`)
  }
  await tx.commit()

  const ids = rows.map((r) => r._id)
  for (let i = 0; i < ids.length; i += 200) {
    const del = client.transaction()
    for (const id of ids.slice(i, i + 200)) del.delete(id)
    await del.commit()
  }
  console.log(`Moved ${rows.length} texts into ${byPage.size} pages.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
