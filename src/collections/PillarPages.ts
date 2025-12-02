import type { CollectionConfig } from 'payload'

export const PillarPages: CollectionConfig = {
  slug: 'pillar-pages',
  admin: {
    useAsTitle: 'headline',
    defaultColumns: ['headline', 'service', 'status'],
    group: 'Content',
    description: 'National service pillar pages (city pages link UP to these)',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    // Service Relationship
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      required: true,
      admin: {
        description: 'Select the service for this pillar page',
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
        description: 'Hero section content',
      },
    },

    // Main Content
    {
      name: 'mainContent',
      type: 'richText',
      admin: {
        description: 'Primary page content',
      },
    },

    // How It Works Section
    {
      name: 'howItWorks',
      type: 'array',
      admin: {
        description: 'Step-by-step process explanation',
      },
      fields: [
        {
          name: 'step',
          type: 'number',
          required: true,
          admin: {
            description: 'Step number',
          },
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          admin: {
            description: 'Step title',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          admin: {
            description: 'Step description',
          },
        },
      ],
    },

    // Benefits Section
    {
      name: 'benefitsSection',
      type: 'richText',
      admin: {
        description: 'Benefits of this service',
      },
    },

    // Requirements Section
    {
      name: 'requirementsSection',
      type: 'richText',
      admin: {
        description: 'Requirements and qualifications',
      },
    },

    // FAQ Section
    {
      name: 'faqSection',
      type: 'array',
      admin: {
        description: 'Frequently asked questions',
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

    // CTA Section
    {
      name: 'ctaSection',
      type: 'richText',
      admin: {
        description: 'Call-to-action section content',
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
