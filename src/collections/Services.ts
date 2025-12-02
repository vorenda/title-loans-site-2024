import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'aprRange', 'loanRange'],
    group: 'Content',
    description: 'Title loan service types and products',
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
        if (operation === 'create' && data.name && !data.slug) {
          data.slug = data.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Service name (e.g., "Auto Title Loans")',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'URL-friendly identifier',
      },
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      maxLength: 300,
      admin: {
        description: 'Brief description for listings and cards (max 300 chars)',
      },
    },
    {
      name: 'longDescription',
      type: 'richText',
      admin: {
        description: 'Full service description for pillar pages',
      },
    },
    {
      name: 'benefits',
      type: 'array',
      admin: {
        description: 'Key benefits of this service',
      },
      fields: [
        {
          name: 'benefit',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'requirements',
      type: 'array',
      admin: {
        description: 'Requirements to qualify for this service',
      },
      fields: [
        {
          name: 'requirement',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'aprRange',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'APR range (e.g., "18%-300%")',
      },
    },
    {
      name: 'loanRange',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Loan amount range (e.g., "$500-$10,000")',
      },
    },
    {
      name: 'faqs',
      type: 'array',
      admin: {
        description: 'Frequently asked questions about this service',
      },
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'keywords',
      type: 'array',
      admin: {
        description: 'SEO keywords for this service',
      },
      fields: [
        {
          name: 'keyword',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'metaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        position: 'sidebar',
        description: 'SEO title (max 70 chars)',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      maxLength: 160,
      admin: {
        position: 'sidebar',
        description: 'SEO meta description (max 160 chars)',
      },
    },
  ],
}
