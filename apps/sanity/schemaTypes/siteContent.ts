import {defineArrayMember, defineField, defineType} from 'sanity'

/* Structured content for the public website: staff and questions. Pages
   that show staff are listed here; the ids match the page texts documents. */

export const STAFF_PAGES = [
  {title: 'Talent Pool (overview)', value: 'talentPool'},
  {title: 'Talent Pool U14', value: 'categoryU14'},
  {title: 'Talent Pool U15', value: 'categoryU15'},
  {title: 'Talent Pool U16', value: 'categoryU16'},
  {title: 'Girls Talent Pool', value: 'categoryGirls'},
  {title: 'National Teams (overview)', value: 'nationalTeams'},
  {title: 'U18 Men', value: 'teamU18Men'},
  {title: 'U18 Women', value: 'teamU18Women'},
  {title: 'U20 Men', value: 'teamU20Men'},
  {title: 'Goalie Development', value: 'goalies'},
]

export const FAQ_TOPICS = [
  {title: 'Talent Pool', value: 'tp'},
  {title: 'National teams', value: 'nt'},
  {title: 'Goalies', value: 'gk'},
  {title: 'Practical', value: 'pr'},
  {title: 'For club coaches', value: 'cl'},
]

export const localeString = defineType({
  name: 'localeString',
  title: 'Short text',
  type: 'object',
  options: {columns: 1},
  fields: [
    defineField({name: 'nl', title: 'Nederlands', type: 'string'}),
    defineField({name: 'fr', title: 'Français', type: 'string'}),
    defineField({name: 'en', title: 'English', type: 'string'}),
  ],
})

export const staffMember = defineType({
  name: 'staffMember',
  title: 'Staff',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'photo', title: 'Photo', type: 'image', options: {hotspot: true}, description: 'Portrait, shown 4:5.'}),
    defineField({name: 'role', title: 'Role', type: 'localeString', description: 'For example "Talent Pool Manager".'}),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      description: 'Not shown on the website. Used to forward contact form messages.',
      validation: (r) => r.email(),
    }),
    defineField({
      name: 'pages',
      title: 'Shown on',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'staffPage',
          fields: [
            defineField({name: 'page', title: 'Page', type: 'string', options: {list: STAFF_PAGES}, validation: (r) => r.required()}),
            defineField({name: 'label', title: 'Red label under the role', type: 'localeString', description: 'For example "Contact person" or "U14 · U15 · U16". Optional.'}),
            defineField({
              name: 'contact',
              title: 'Contact person for this page',
              type: 'boolean',
              initialValue: false,
              description: 'Shown at the top of the page. On Talent Pool, National Teams and Goalie Development, also shown on the contact page.',
            }),
          ],
          preview: {
            select: {page: 'page', contact: 'contact'},
            prepare: ({page, contact}) => ({
              title: STAFF_PAGES.find((p) => p.value === page)?.title ?? page,
              subtitle: contact ? 'Contact person' : undefined,
            }),
          },
        }),
      ],
    }),
    defineField({name: 'order', title: 'Order', type: 'number', description: 'Lower numbers are shown first.'}),
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', subtitle: 'role.en', media: 'photo'},
  },
})

export const faqItem = defineType({
  name: 'faqItem',
  title: 'Question',
  type: 'document',
  fields: [
    defineField({name: 'topic', title: 'Topic', type: 'string', options: {list: FAQ_TOPICS, layout: 'radio'}, validation: (r) => r.required()}),
    defineField({name: 'question', title: 'Question', type: 'localeString', validation: (r) => r.required()}),
    defineField({name: 'answer', title: 'Answer', type: 'localeText', validation: (r) => r.required()}),
    defineField({name: 'order', title: 'Order', type: 'number', description: 'Lower numbers are shown first within the topic.'}),
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'topic', direction: 'asc'}, {field: 'order', direction: 'asc'}]}],
  preview: {
    select: {q: 'question.nl', en: 'question.en', topic: 'topic'},
    prepare: ({q, en, topic}) => ({title: q || en, subtitle: FAQ_TOPICS.find((t) => t.value === topic)?.title}),
  },
})
