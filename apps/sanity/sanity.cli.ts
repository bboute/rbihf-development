import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'avnz1jch',
    dataset: 'production',
  },
  studioHost: 'btpp',
  deployment: {
    appId: 'pytqv6kxd26p3cy4hos99uda',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  },
})
