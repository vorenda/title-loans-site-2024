import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'cityName',
    defaultColumns: ['cityName', 'stateAbbr', 'areaCode', 'localPhone'],
    group: 'Content',
    description: 'Cities and locations served',
    listSearchableFields: ['cityName', 'stateAbbr', 'county'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create' && data.cityName && data.stateAbbr && !data.slug) {
          data.slug = `${data.cityName}-${data.stateAbbr}`
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    // Basic Location Info
    {
      name: 'cityName',
      type: 'text',
      required: true,
      admin: {
        description: 'City name (e.g., "Jacksonville")',
      },
    },
    {
      name: 'stateAbbr',
      type: 'text',
      required: true,
      maxLength: 2,
      admin: {
        description: 'State abbreviation (e.g., "FL", "CA")',
      },
    },
    {
      name: 'stateFull',
      type: 'text',
      required: true,
      admin: {
        description: 'Full state name (e.g., "Florida")',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'URL slug (auto-generated)',
      },
    },
    {
      name: 'county',
      type: 'text',
      admin: {
        description: 'County name for local SEO',
      },
    },

    // Local Phone (Anti-Doorway - must use local area code)
    {
      name: 'areaCode',
      type: 'text',
      maxLength: 3,
      admin: {
        description: 'Local area code (e.g., "904", "305") - NOT 800!',
      },
    },
    {
      name: 'localPhone',
      type: 'text',
      admin: {
        description: 'Formatted local phone (e.g., "(904) 555-0127")',
      },
    },

    // Anti-Doorway Local Facts
    {
      name: 'landmarks',
      type: 'array',
      admin: {
        description: 'Local landmarks (proves local knowledge)',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'highways',
      type: 'array',
      admin: {
        description: 'Major highways (e.g., "I-95", "US-1")',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'exits',
      type: 'array',
      admin: {
        description: 'Highway exits near location',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'neighboringCities',
      type: 'array',
      admin: {
        description: 'Nearby cities for "Also serving" section',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },

    // Demographics
    {
      name: 'population',
      type: 'number',
      admin: {
        description: 'City population',
      },
    },
    {
      name: 'zipCodes',
      type: 'array',
      admin: {
        description: 'ZIP codes served',
      },
      fields: [
        {
          name: 'code',
          type: 'text',
          required: true,
        },
      ],
    },

    // SEO
    {
      name: 'metaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        position: 'sidebar',
        description: 'SEO title for location pages',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      maxLength: 160,
      admin: {
        position: 'sidebar',
        description: 'SEO meta description',
      },
    },
  ],
}
