import {defineField, defineType, type SlugValidationContext} from 'sanity'

/* News is translated per document: each article has one language, and the
   document-internationalization plugin links an article to its translations.
   The same slug may be used once per language. */
async function isUniqueInLanguage(slug: string, context: SlugValidationContext) {
  const {document, getClient} = context
  const id = document?._id.replace(/^drafts\./, '')
  if (!id) return true
  const client = getClient({apiVersion: '2024-10-01'})
  return client.fetch<boolean>(
    `!defined(*[_type == "post" && !(_id in [$draft, $published]) && slug.current == $slug && language == $language][0]._id)`,
    {draft: `drafts.${id}`, published: id, slug, language: (document as {language?: string}).language ?? null},
  )
}

export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'title',
      title: 'Title',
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
        isUnique: isUniqueInLanguage,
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
  ],
  preview: {
    select: {
      title: 'title',
      language: 'language',
      media: 'mainImage',
    },
    prepare: ({title, language, media}) => ({
      title,
      subtitle: language ? String(language).toUpperCase() : 'No language set',
      media,
    }),
  },
})
