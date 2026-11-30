import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {deskStructure} from './deskStructure'

import {pageCopyPages} from './schemaTypes/pageCopy'

const hubPageTypes = new Set([
  'talentPoolPage',
  'nationalTeamsPage',
  'eventLabels',
  'pathwayPage',
  ...pageCopyPages.map((p) => `copy_${p.id}`),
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
    templates: (templates) =>
      templates.filter((template) => !hubPageTypes.has(template.schemaType)),
  },
  document: {
    actions: (actions, context) =>
      hubPageTypes.has(context.schemaType)
        ? actions.filter((action) => action.action !== 'duplicate' && action.action !== 'delete')
        : actions,
  },
})
