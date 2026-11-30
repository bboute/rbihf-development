/* One-off: staff used to say which pages they appear on; now each page has an
   ordered staff list ("Photos & staff", document page-<page>). Copies the old
   assignments into those lists (in the old order) and removes the old fields.
   Run from apps/sanity:  npx sanity exec scripts/move-staff-to-pages.ts --with-user-token */
import {getCliClient} from 'sanity/cli'

type Assignment = {page?: string; label?: unknown; contact?: boolean}
type Person = {_id: string; name?: string; order?: number; pages?: Assignment[]}

async function main() {
  const client = getCliClient({apiVersion: '2024-10-01'})
  const people = await client.fetch<Person[]>(
    `*[_type == "staffMember" && !(_id in path("drafts.**")) && (defined(pages) || defined(order))] | order(coalesce(order, 99) asc, name asc){_id, name, order, pages}`,
  )
  const byPage = new Map<string, Array<{person: Person; a: Assignment}>>()
  for (const person of people)
    for (const a of person.pages ?? []) if (a.page) byPage.set(a.page, [...(byPage.get(a.page) ?? []), {person, a}])

  const tx = client.transaction()
  for (const [page, rows] of byPage) {
    const id = `page-${page}`
    const existing = await client.fetch<string[]>(`*[_id == $id][0].staff[].person._ref`, {id})
    const items = rows
      .filter(({person}) => !(existing ?? []).includes(person._id))
      .map(({person, a}, i) => ({
        _key: `${person._id.slice(0, 8)}${i}`,
        _type: 'staffSlot',
        person: {_type: 'reference', _ref: person._id},
        ...(a.label ? {label: a.label} : {}),
        contact: Boolean(a.contact),
      }))
    tx.createIfNotExists({_id: id, _type: 'pageSettings', page})
    if (items.length) tx.patch(id, (p) => p.setIfMissing({staff: []}).append('staff', items))
    console.log(`${page}: ${rows.map((r) => r.person.name).join(', ')}`)
  }
  for (const person of people) tx.patch(person._id, (p) => p.unset(['pages', 'order']))
  await tx.commit()
  console.log(`Moved ${people.length} staff member(s) into the page staff lists.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
