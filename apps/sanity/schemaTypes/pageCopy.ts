import {defineField, defineType} from 'sanity'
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
 * Photos for a page live in one "pagePhotos" document (id photos-<page>).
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

/** Pages that have photo areas, and which ones. */
export const photoPages = Object.entries(photoSlots as Record<string, string[]>).map(([id, slots]) => ({
  id,
  title: pageTitle(id),
  slots,
}))

export const pagePhotos = defineType({
  name: 'pagePhotos',
  title: 'Page photos',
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
        hidden: ({document}) =>
          !((photoSlots as Record<string, string[]>)[String(document?.page ?? '')] ?? []).includes(name),
      }),
    ),
  ],
  preview: {
    select: {page: 'page', media: 'hero'},
    prepare: ({page, media}) => ({title: `Photos · ${pageTitle(page)}`, media}),
  },
})
