import {defineArrayMember, defineField, defineType} from 'sanity'

/* Structured content for the public website: staff and questions. Which
   staff appear on a page, and in what order, is set on that page's
   "Photos & staff" document (pageSettings). */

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
  ],
  preview: {
    select: {title: 'name', subtitle: 'role.nl', media: 'photo'},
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
