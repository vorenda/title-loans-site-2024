import type { CollectionConfig } from 'payload'

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  admin: {
    useAsTitle: 'headline',
    defaultColumns: ['headline', 'location', 'ctaPhone', 'publishedAt'],
    group: 'Content',
    description: 'City-specific landing pages (Anti-Doorway with local facts)',
    listSearchableFields: ['headline'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  hooks: {
    afterChange: [
      async ({ doc, operation }) => {
        // ISR revalidation on publish
        if (operation === 'update' && doc.publishedAt) {
          try {
            const siteUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
            // Trigger revalidation for this city page
            await fetch(`${siteUrl}/api/revalidate?path=/locations/${doc.location?.stateAbbr?.toLowerCase()}/${doc.location?.slug}`)
          } catch (error) {
            console.error('Revalidation failed:', error)
          }
        }
      },
    ],
  },
  fields: [
    // Location Relationship
    {
      name: 'location',
      type: 'relationship',
      relationTo: 'locations',
      required: true,
      admin: {
        description: 'Select the city/location for this page',
      },
    },

    // Hero Section
    {
      name: 'headline',
      type: 'text',
      admin: {
        description: 'Main page headline (H1)',
      },
    },
    {
      name: 'heroContent',
      type: 'richText',
      admin: {
        description: 'Hero section content below headline',
      },
    },

    // Anti-Doorway Local Proof Section (Critical!)
    {
      name: 'localProofSection',
      type: 'richText',
      admin: {
        description: 'Content using local landmarks, highways, exits to prove local knowledge',
      },
    },

    // Services Content
    {
      name: 'servicesSection',
      type: 'richText',
      admin: {
        description: 'Overview of services available in this city',
      },
    },

    // YMYL Compliance Section
    {
      name: 'complianceSection',
      type: 'richText',
      admin: {
        description: 'State compliance info, rates, disclaimers for this city',
      },
    },

    // FAQ Section
    {
      name: 'faqSection',
      type: 'array',
      admin: {
        description: 'City-specific FAQs',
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

    // CTA - Must use local area code!
    {
      name: 'ctaPhone',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Local phone number (must use local area code, NOT 1-800!)',
      },
    },

    // SEO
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

    // Publishing
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        description: 'Publication date',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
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
