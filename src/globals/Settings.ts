import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  admin: {
    group: 'Admin',
    description: 'Site-wide settings and configuration',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => !!user,
  },
  fields: [
    // Site Identity
    {
      name: 'siteName',
      type: 'text',
      required: true,
      admin: {
        description: 'Website name',
      },
    },
    {
      name: 'tagline',
      type: 'text',
      admin: {
        description: 'Site tagline or slogan',
      },
    },

    // Contact Info
    {
      name: 'mainPhone',
      type: 'text',
      admin: {
        description: 'Main contact phone number',
      },
    },
    {
      name: 'email',
      type: 'email',
      admin: {
        description: 'Main contact email',
      },
    },
    {
      name: 'address',
      type: 'textarea',
      admin: {
        description: 'Business address',
      },
    },

    // Branding
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Site logo',
      },
    },
    {
      name: 'favicon',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Favicon (32x32 or 16x16)',
      },
    },

    // Default SEO
    {
      name: 'defaultMetaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        description: 'Default SEO title template',
      },
    },
    {
      name: 'defaultMetaDescription',
      type: 'textarea',
      maxLength: 160,
      admin: {
        description: 'Default SEO meta description',
      },
    },
    {
      name: 'ogImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Default Open Graph image for social sharing',
      },
    },

    // YMYL Compliance Disclaimers
    {
      name: 'footerDisclaimer',
      type: 'textarea',
      admin: {
        description: 'Footer disclaimer text (YMYL compliance)',
      },
    },
    {
      name: 'aprDisclosure',
      type: 'textarea',
      admin: {
        description: 'APR disclosure text',
      },
    },
    {
      name: 'lenderDisclosure',
      type: 'textarea',
      admin: {
        description: 'Lender disclosure text',
      },
    },
    {
      name: 'riskWarning',
      type: 'textarea',
      admin: {
        description: 'Risk warning for title loan products',
      },
    },

    // Social Links
    {
      name: 'socialLinks',
      type: 'group',
      fields: [
        {
          name: 'facebook',
          type: 'text',
          admin: {
            description: 'Facebook page URL',
          },
        },
        {
          name: 'twitter',
          type: 'text',
          admin: {
            description: 'Twitter profile URL',
          },
        },
        {
          name: 'instagram',
          type: 'text',
          admin: {
            description: 'Instagram profile URL',
          },
        },
        {
          name: 'linkedin',
          type: 'text',
          admin: {
            description: 'LinkedIn page URL',
          },
        },
      ],
    },

    // Analytics
    {
      name: 'googleAnalyticsId',
      type: 'text',
      admin: {
        description: 'Google Analytics tracking ID (e.g., G-XXXXXXXXXX)',
      },
    },
    {
      name: 'googleTagManagerId',
      type: 'text',
      admin: {
        description: 'Google Tag Manager ID (e.g., GTM-XXXXXXX)',
      },
    },
  ],
}
