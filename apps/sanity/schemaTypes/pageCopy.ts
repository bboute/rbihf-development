import {defineField, defineType} from 'sanity'
import manifest from '../../web/lib/copy/manifest.json'
import photoSlots from '../../web/lib/cms/photoSlots.json'

/**
 * "Page texts": one document per website page (id copy-<page>), one field per
 * text, each with Dutch, French and English. The fields are generated from
 * apps/web/lib/copy/manifest.json (run `node scripts/sync-copy-manifest.mjs`
 * after adding texts). Empty languages fall back to the website's built-in
 * text, so nothing breaks while translations are in progress.
 */

type Entry = {key: string; en: string; group: string}
type Page = {id: string; title: string; groups: Array<{name: string; title: string}>; entries: Entry[]}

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

const PHOTO_TITLES: Record<string, {title: string; description: string}> = {
  hero: {title: 'Top photo', description: 'The large photo behind the page title. Landscape, at least 2000 px wide.'},
  feature: {title: 'Side photo', description: 'The photo on the right of the dark band further down the page.'},
  band: {title: 'Wide photo', description: 'The wide photo under the introduction.'},
}
const slotsFor = (id: string): string[] => (photoSlots as Record<string, string[]>)[id] ?? []

const FAQ_KEY = /^(tp|nt|gk|pr|cl)_[qa]\d+$/

const label = (s: string) => (s.length > 80 ? `${s.slice(0, 78).trim()}…` : s)

export const pageCopyTypes = (manifest.pages as Page[]).map((page) =>
  defineType({
    name: `copy_${page.id}`,
    title: `Texts · ${page.title}`,
    type: 'document',
    fieldsets: [
      ...(slotsFor(page.id).length ? [{name: 'photos', title: 'Photos', options: {collapsible: true, collapsed: false}}] : []),
      ...page.groups.map((g) => ({name: g.name, title: g.title, options: {collapsible: true, collapsed: true}})),
    ],
    fields: [
      ...slotsFor(page.id).map((slot) =>
        defineField({
          name: `photo_${slot}`,
          title: PHOTO_TITLES[slot]?.title ?? slot,
          description: PHOTO_TITLES[slot]?.description,
          type: 'image',
          options: {hotspot: true},
          fieldset: 'photos',
        }),
      ),
      // FAQ questions live in "Questions (FAQ)" documents, not in the page texts.
      ...page.entries.filter((e) => !(page.id === 'faq' && FAQ_KEY.test(e.key))).map((e) =>
      defineField({
        name: e.key,
        title: label(e.en),
        description: e.en.length > 80 ? e.en : undefined,
        type: 'localeText',
        fieldset: e.group,
      }),
      ),
    ],
    preview: {prepare: () => ({title: `Texts · ${page.title}`})},
  }),
)

export const pageCopyPages = (manifest.pages as Page[]).map(({id, title}) => ({id, title}))
