import {defineField, defineType} from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Post',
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
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      description: 'Short summary of the post content',
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{type: 'block'}],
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
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      description: 'Author name for the post',
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'reference', to: {type: 'talentPoolCategory'}}],
      description: 'Associate this post with talent pool categories',
    }),
    defineField({
      name: 'fundamentalCategories',
      title: 'Fundamental Categories',
      type: 'array',
      of: [{type: 'reference', to: {type: 'fundamentalCategory'}}],
      description: 'Associate this post with fundamental categories',
    }),
    defineField({name: 'title_nl', title: 'Title', type: 'string', fieldset: 'nl'}),
    defineField({name: 'excerpt_nl', title: 'Excerpt', type: 'text', rows: 3, fieldset: 'nl', validation: (Rule) => Rule.max(200)}),
    defineField({name: 'content_nl', title: 'Content', type: 'array', of: [{type: 'block'}], fieldset: 'nl'}),
    defineField({name: 'title_fr', title: 'Title', type: 'string', fieldset: 'fr'}),
    defineField({name: 'excerpt_fr', title: 'Excerpt', type: 'text', rows: 3, fieldset: 'fr', validation: (Rule) => Rule.max(200)}),
    defineField({name: 'content_fr', title: 'Content', type: 'array', of: [{type: 'block'}], fieldset: 'fr'}),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
    },
  },
})
