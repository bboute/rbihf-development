import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {documentInternationalization} from '@sanity/document-internationalization'
import {LANGUAGES} from './schemaTypes/languages'
import {schemaTypes} from './schemaTypes'
import {deskStructure} from './deskStructure'


const hubPageTypes = new Set([
  'homePage',
  'talentPoolPage',
  'nationalTeamsPage',
  'eventLabels',
  'pathwayPage',
  'pageText',
  'pagePhotos',
])

export default defineConfig({
  name: 'default',
  title: 'BTPP',

  projectId: 'avnz1jch',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: deskStructure,
    }),
    visionTool(),
    documentInternationalization({
      supportedLanguages: LANGUAGES,
      schemaTypes: ['post'],
    }),
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) => [
      // News is created per language through the translation plugin's templates,
      // so the plain "Post" template (no language) is removed.
      ...templates.filter((template) => !hubPageTypes.has(template.schemaType) && template.id !== 'post'),
      {
        id: 'pagePhotos-page',
        title: 'Page photos',
        schemaType: 'pagePhotos',
        parameters: [{name: 'page', type: 'string'}],
        value: (params: {page: string}) => ({page: params.page}),
      },
      {
        id: 'faqItem-topic',
        title: 'Question in topic',
        schemaType: 'faqItem',
        parameters: [{name: 'topic', type: 'string'}],
        value: (params: {topic: string}) => ({topic: params.topic}),
      },
    ],
  },
  document: {
    actions: (actions, context) =>
      hubPageTypes.has(context.schemaType)
        ? actions.filter((action) => action.action !== 'duplicate' && action.action !== 'delete')
        : actions,
  },
})
