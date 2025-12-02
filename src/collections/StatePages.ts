import type { CollectionConfig } from 'payload'

export const StatePages: CollectionConfig = {
  slug: 'state-pages',
  admin: {
    useAsTitle: 'stateFull',
    defaultColumns: ['stateFull', 'stateAbbr', 'maxAPR', 'regulatoryBody'],
    group: 'Content',
    description: 'State-level pages with compliance information (YMYL)',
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
        if (operation === 'create' && data.stateFull && !data.slug) {
          data.slug = data.stateFull
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    // State Identification
    {
      name: 'stateAbbr',
      type: 'text',
      required: true,
      unique: true,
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

    // Page Content
    {
      name: 'headline',
      type: 'text',
      admin: {
        description: 'Page headline (H1)',
      },
    },
    {
      name: 'introduction',
      type: 'richText',
      admin: {
        description: 'Introduction content about title loans in this state',
      },
    },

    // YMYL Compliance Section (Critical for Title Loans)
    {
      name: 'regulations',
      type: 'richText',
      admin: {
        description: 'State-specific regulations and legal requirements',
      },
    },
    {
      name: 'maxAPR',
      type: 'text',
      admin: {
        description: 'Maximum APR allowed in this state',
      },
    },
    {
      name: 'regulatoryBody',
      type: 'text',
      admin: {
        description: 'State regulatory agency (e.g., "Florida OFR")',
      },
    },
    {
      name: 'regulatoryUrl',
      type: 'text',
      admin: {
        description: 'URL to regulatory agency website',
      },
    },
    {
      name: 'disclaimer',
      type: 'textarea',
      admin: {
        description: 'State-specific legal disclaimer (required for YMYL)',
      },
    },

    // Rate Structure
    {
      name: 'rateStructure',
      type: 'array',
      admin: {
        description: 'Tiered rate structure by loan amount',
      },
      fields: [
        {
          name: 'loanRange',
          type: 'text',
          required: true,
          admin: {
            description: 'Loan amount range (e.g., "$0-$2,000")',
          },
        },
        {
          name: 'maxRate',
          type: 'text',
          required: true,
          admin: {
            description: 'Maximum rate for this tier (e.g., "30% APR")',
          },
        },
      ],
    },

    // Cities Relationship
    {
      name: 'cities',
      type: 'relationship',
      relationTo: 'locations',
      hasMany: true,
      admin: {
        description: 'Cities served in this state',
      },
    },

    // SEO
    {
      name: 'metaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        position: 'sidebar',
        description: 'SEO title',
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

    // Status
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
