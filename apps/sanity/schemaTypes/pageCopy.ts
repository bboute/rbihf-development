import {defineField, defineType} from 'sanity'
import manifest from '../../web/lib/copy/manifest.json'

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

const label = (s: string) => (s.length > 80 ? `${s.slice(0, 78).trim()}…` : s)

export const pageCopyTypes = (manifest.pages as Page[]).map((page) =>
  defineType({
    name: `copy_${page.id}`,
    title: `Texts · ${page.title}`,
    type: 'document',
    fieldsets: page.groups.map((g) => ({name: g.name, title: g.title, options: {collapsible: true, collapsed: true}})),
    fields: page.entries.map((e) =>
      defineField({
        name: e.key,
        title: label(e.en),
        description: e.en.length > 80 ? e.en : undefined,
        type: 'localeText',
        fieldset: e.group,
      }),
    ),
    preview: {prepare: () => ({title: `Texts · ${page.title}`})},
  }),
)

export const pageCopyPages = (manifest.pages as Page[]).map(({id, title}) => ({id, title}))
