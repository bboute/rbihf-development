import {defineField, defineType, type Rule} from 'sanity'

/* One news article in three languages. Each language has its own tab with
   title, excerpt and text; photo, date, slug and categories are shared under
   "Settings". The English fields keep their original names (title, excerpt,
   content) so existing articles stay as they are. An empty language falls
   back to another one on the website. */

const LANGS = [
  {id: 'nl', title: 'Nederlands', suffix: '_nl'},
  {id: 'fr', title: 'Français', suffix: '_fr'},
  {id: 'en', title: 'English', suffix: ''},
] as const

type Doc = Record<string, unknown> | undefined

const titles = (doc: Doc) => LANGS.map((l) => doc?.[`title${l.suffix}`]).filter(Boolean) as string[]

/** At least one language needs a title. */
const needsATitle = (rule: Rule) =>
  rule.custom((_value: unknown, context: {document?: Doc}) =>
    titles(context.document).length ? true : 'Add a title in at least one language.',
  )

const blockContent = {type: 'array' as const, of: [{type: 'block'}]}

export const post = defineType({
  name: 'post',
  title: 'News article',
  type: 'document',
  groups: [
    {name: 'nl', title: 'Nederlands', default: true},
    {name: 'fr', title: 'Français'},
    {name: 'en', title: 'English'},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    ...LANGS.flatMap((l) => [
      defineField({name: `title${l.suffix}`, title: 'Title', type: 'string', group: l.id, validation: needsATitle}),
      defineField({
        name: `excerpt${l.suffix}`,
        title: 'Excerpt',
        type: 'text',
        rows: 3,
        description: 'Short summary shown in news lists.',
        group: l.id,
        validation: (rule) => rule.max(200),
      }),
      defineField({name: `content${l.suffix}`, title: 'Text', ...blockContent, group: l.id}),
    ]),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The web address of the article, the same in every language.',
      group: 'settings',
      options: {
        source: (doc) => titles(doc as Doc)[0] ?? '',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      group: 'settings',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      group: 'settings',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      group: 'settings',
      description: 'Author name for the post',
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      group: 'settings',
      of: [{type: 'reference', to: {type: 'talentPoolCategory'}}],
      description: 'Associate this post with talent pool categories',
    }),
    defineField({
      name: 'fundamentalCategories',
      title: 'Fundamental Categories',
      type: 'array',
      group: 'settings',
      of: [{type: 'reference', to: {type: 'fundamentalCategory'}}],
      description: 'Associate this post with fundamental categories',
    }),
  ],
  orderings: [{title: 'Newest first', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {
    select: {nl: 'title_nl', fr: 'title_fr', en: 'title', media: 'mainImage'},
    prepare: ({nl, fr, en, media}) => ({
      title: nl || fr || en || '(no title)',
      subtitle: [nl && 'NL', fr && 'FR', en && 'EN'].filter(Boolean).join(' · '),
      media,
    }),
  },
})
