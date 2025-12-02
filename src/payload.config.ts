import path from 'path'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { slateEditor } from '@payloadcms/richtext-slate'
import sharp from 'sharp'

// Import collections
import { Users } from './collections/Users'
import { Services } from './collections/Services'
import { Locations } from './collections/Locations'
import { StatePages } from './collections/StatePages'
import { CityPages } from './collections/CityPages'
import { PillarPages } from './collections/PillarPages'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'

// Import globals
import { Settings } from './globals/Settings'

export default buildConfig({
  admin: {
    user: 'users',
    meta: {
      titleSuffix: ' - Title Loans Admin',
    },
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  collections: [
    Users,
    Services,
    Locations,
    StatePages,
    CityPages,
    PillarPages,
    Leads,
    Media,
  ],
  globals: [
    Settings,
  ],
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  editor: slateEditor({}),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  sharp,
})
