import {defineField, defineType} from 'sanity'

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fieldsets: [
    {name: 'nl', title: 'Nederlands', description: 'Leave empty to show the main text.', options: {collapsible: true, collapsed: true}},
    {name: 'fr', title: 'Français', description: 'Leave empty to show the main text.', options: {collapsible: true, collapsed: true}},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      description: 'Main text (English). Dutch and French versions are at the bottom.',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Description of the event',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'datetime',
      description: 'Optional end date for camps and multi-day events',
      validation: (Rule) =>
        Rule.custom((endDate, context) => {
          const startDate = (context.document as {startDate?: string})?.startDate

          return !endDate || !startDate || new Date(endDate) >= new Date(startDate)
            ? true
            : 'End date must be after the event date'
        }),
    }),
    defineField({
      name: 'status',
      title: 'Planning Status',
      type: 'string',
      initialValue: 'confirmed',
      options: {
        layout: 'radio',
        list: [
          {title: 'Confirmed', value: 'confirmed'},
          {title: 'Provisional', value: 'provisional'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'reference', to: {type: 'talentPoolCategory'} }],
      validation: (Rule) => Rule.required().min(1),
      description: 'Associate this event with talent pool categories',
    }),
    defineField({name: 'title_nl', title: 'Title', type: 'string', fieldset: 'nl'}),
    defineField({name: 'description_nl', title: 'Description', type: 'text', fieldset: 'nl'}),
    defineField({name: 'title_fr', title: 'Title', type: 'string', fieldset: 'fr'}),
    defineField({name: 'description_fr', title: 'Description', type: 'text', fieldset: 'fr'}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'venue',
      media: 'mainImage',
    },
  },
})