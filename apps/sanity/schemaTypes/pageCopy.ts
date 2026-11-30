import {defineArrayMember, defineField, defineType} from 'sanity'
import manifest from '../../web/lib/copy/manifest.json'
import photoSlots from '../../web/lib/cms/photoSlots.json'

/**
 * Page texts and photos.
 *
 * Every text on the website is its own small "pageText" document (id
 * text-<page>-<key>) with Dutch, French and English. Keeping texts as
 * documents with the same few fields, instead of one field per text, keeps
 * the dataset far below Sanity's limit on distinct field names, and lets
 * editors search across all texts. Texts are created by the seed
 * (apps/sanity/seed); editors only change them. Empty languages fall back to
 * the website's built-in text.
 *
 * Photos and the staff list of a page live in one "pageSettings" document
 * (id page-<page>), shown as "Photos & staff".
 */

type Page = {id: string; title: string}

export const pageCopyPages = (manifest.pages as Page[]).map(({id, title}) => ({id, title}))
const pageTitle = (id?: string) => pageCopyPages.find((p) => p.id === id)?.title ?? id ?? ''

export const localeText = defineType({
  name: 'localeText',
  title: 'Text',
  type: 'object',
  options: {columns: 1},
  fields: [
    defineField({name: 'nl', title: 'Nederlands', type: 'text', rows: 2}),
    defineField({name: 'fr', title: 'Français', type: 'text', rows: 2}),
    defineField({name: 'en', title: 'English', type: 'text', rows: 2}),
  ],
})

export const pageText = defineType({
  name: 'pageText',
  title: 'Page text',
  type: 'document',
  fields: [
    defineField({name: 'text', title: 'Text', type: 'localeText'}),
    defineField({name: 'page', title: 'Page', type: 'string', readOnly: true}),
    defineField({name: 'section', title: 'Section', type: 'string', readOnly: true}),
    defineField({name: 'key', title: 'Key', type: 'string', readOnly: true, hidden: true}),
    defineField({name: 'order', title: 'Order', type: 'number', readOnly: true, hidden: true}),
  ],
  orderings: [{title: 'Page order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {nl: 'text.nl', en: 'text.en', section: 'section', page: 'page'},
    prepare: ({nl, en, section, page}) => ({
      title: nl || en || '(empty)',
      subtitle: [pageTitle(page), section].filter(Boolean).join(' · '),
    }),
  },
})

const PHOTO_FIELDS: Record<string, {title: string; description: string}> = {
  hero: {title: 'Top photo', description: 'The large photo behind the page title. Landscape, at least 2000 px wide.'},
  feature: {title: 'Side photo', description: 'The photo on the right of the dark band further down the page.'},
  band: {title: 'Wide photo', description: 'The wide photo under the introduction.'},
}

const SLOTS = photoSlots as Record<string, string[]>

/** Pages with staff cards, or whose contact person is shown elsewhere. */
export const STAFF_PAGES: Record<string, string> = {
  talentPool: 'Staff cards on the page. The contact person is also shown on the contact page.',
  categoryU14: 'Staff cards on the page; the contact person is shown at the top.',
  categoryU15: 'Staff cards on the page; the contact person is shown at the top.',
  categoryU16: 'Staff cards on the page; the contact person is shown at the top.',
  categoryGirls: 'Staff cards on the page; the contact person is shown at the top.',
  nationalTeams: 'This page has no staff cards: the contact person is shown on the contact page.',
  teamU18Men: 'Staff cards on the page; the contact person is shown at the top.',
  teamU18Women: 'Staff cards on the page; the contact person is shown at the top.',
  teamU20Men: 'Staff cards on the page; the contact person is shown at the top.',
  goalies: 'Staff cards on the page. The contact person is also shown on the contact page.',
}

/** Pages that get a "Photos & staff" document. */
export const settingsPages = pageCopyPages
  .filter((p) => (SLOTS[p.id] ?? []).length || p.id in STAFF_PAGES)
  .map((p) => ({...p, photos: (SLOTS[p.id] ?? []).length > 0, staff: p.id in STAFF_PAGES}))

const pageOf = (document: unknown) => String((document as {page?: string} | undefined)?.page ?? '')

export const pageSettings = defineType({
  name: 'pageSettings',
  title: 'Photos & staff',
  type: 'document',
  fields: [
    defineField({name: 'page', title: 'Page', type: 'string', readOnly: true, hidden: true}),
    ...Object.entries(PHOTO_FIELDS).map(([name, f]) =>
      defineField({
        name,
        title: f.title,
        description: f.description,
        type: 'image',
        options: {hotspot: true},
        // Only show the photo areas this page has.
        hidden: ({document}) => !(SLOTS[pageOf(document)] ?? []).includes(name),
      }),
    ),
    defineField({
      name: 'staff',
      title: 'Staff',
      type: 'array',
      description: 'Drag to change the order. Add people under "Staff" in the main menu first.',
      hidden: ({document}) => !(pageOf(document) in STAFF_PAGES),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'staffSlot',
          fields: [
            defineField({name: 'person', title: 'Person', type: 'reference', to: [{type: 'staffMember'}], validation: (r) => r.required()}),
            defineField({name: 'label', title: 'Red label under the role', type: 'localeString', description: 'For example "Contact person" or "U14 · U15 · U16". Optional.'}),
            defineField({name: 'contact', title: 'Contact person for this page', type: 'boolean', initialValue: false}),
          ],
          preview: {
            select: {name: 'person.name', role: 'person.role.nl', roleEn: 'person.role.en', media: 'person.photo', contact: 'contact'},
            prepare: ({name, role, roleEn, media, contact}) => ({
              title: name ?? '(choose a person)',
              subtitle: [role || roleEn, contact ? 'Contact person' : null].filter(Boolean).join(' · '),
              media,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {page: 'page', media: 'hero'},
    prepare: ({page, media}) => ({title: `Photos & staff · ${pageTitle(page)}`, media}),
  },
})
