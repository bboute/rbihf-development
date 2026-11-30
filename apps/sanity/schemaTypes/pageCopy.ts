import {defineArrayMember, defineField, defineType} from 'sanity'
import {PageTextsInput} from '../components/PageTextsInput'
import manifest from '../../web/lib/copy/manifest.json'
import photoSlots from '../../web/lib/cms/photoSlots.json'

/**
 * Pages. Each website page is one "pageSettings" document (id page-<page>)
 * with its texts (a form with a language switch, see PageTextsInput), its
 * photos and its staff list.
 *
 * Texts are stored as an array [{_key: <text key>, nl, fr, en}], so all
 * pages share the same few field names and the dataset stays far below
 * Sanity's limit of 2,000 distinct field names. Empty languages fall back to
 * the website's built-in text.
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


const pageOf = (document: unknown) => String((document as {page?: string} | undefined)?.page ?? '')

export const pageSettings = defineType({
  name: 'pageSettings',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'texts', title: 'Texts', default: true},
    {name: 'photos', title: 'Photos', hidden: ({document}) => !(SLOTS[pageOf(document)] ?? []).length},
    {name: 'staff', title: 'Staff', hidden: ({document}) => !(pageOf(document) in STAFF_PAGES)},
  ],
  fields: [
    defineField({name: 'page', title: 'Page', type: 'string', readOnly: true, hidden: true}),
    defineField({
      name: 'texts',
      title: 'Texts',
      type: 'array',
      group: 'texts',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pageTextItem',
          fields: [
            defineField({name: 'nl', title: 'Nederlands', type: 'text'}),
            defineField({name: 'fr', title: 'Français', type: 'text'}),
            defineField({name: 'en', title: 'English', type: 'text'}),
          ],
        }),
      ],
      components: {input: PageTextsInput},
    }),
    ...Object.entries(PHOTO_FIELDS).map(([name, f]) =>
      defineField({
        name,
        title: f.title,
        description: f.description,
        type: 'image',
        options: {hotspot: true},
        group: 'photos',
        // Only show the photo areas this page has.
        hidden: ({document}) => !(SLOTS[pageOf(document)] ?? []).includes(name),
      }),
    ),
    defineField({
      name: 'staff',
      title: 'Staff',
      type: 'array',
      description: 'Drag to change the order. Add people under "Staff" in the main menu first.',
      group: 'staff',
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
    prepare: ({page, media}) => ({title: pageTitle(page), media}),
  },
})
