import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  typegen: {
    path: '../{app,components,lib}/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../types/sanity.types.ts',
  },
  // Studio publicado em https://uai-ferragista.sanity.studio (`npm run deploy`).
  studioHost: 'uai-ferragista',
  deployment: { appId: 'qtyhcjfhoyvsrxxo37rxr3qh' },
})
