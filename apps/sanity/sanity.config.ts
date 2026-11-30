import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {deskStructure} from './deskStructure'


const hubPageTypes = new Set([
  'homePage',
  'talentPoolPage',
  'nationalTeamsPage',
  'eventLabels',
  'pathwayPage',
  'pageText',
  'pageSettings',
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
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter((template) => !hubPageTypes.has(template.schemaType)),
      {
        id: 'pageSettings-page',
        title: 'Photos & staff',
        schemaType: 'pageSettings',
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
