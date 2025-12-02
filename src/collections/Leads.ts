import type { CollectionConfig } from 'payload'

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'city', 'state', 'service', 'createdAt'],
    group: 'CRM',
    description: 'Lead submissions from contact forms',
  },
  access: {
    read: ({ req: { user } }) => !!user,
    create: () => true, // Public can submit leads
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  hooks: {
    afterChange: [
      async ({ doc, operation }) => {
        // Send notification on new lead
        if (operation === 'create') {
          console.log('New lead received:', doc.email)

          // Optional webhook to external CRM
          if (process.env.WEBHOOK_NEW_LEAD) {
            try {
              await fetch(process.env.WEBHOOK_NEW_LEAD, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(doc),
              })
            } catch (error) {
              console.error('Webhook failed:', error)
            }
          }
        }
      },
    ],
  },
  fields: [
    // Contact Info
    {
      name: 'name',
      type: 'text',
      admin: {
        description: 'Lead name',
      },
    },
    {
      name: 'email',
      type: 'email',
      admin: {
        description: 'Lead email address',
      },
    },
    {
      name: 'phone',
      type: 'text',
      admin: {
        description: 'Lead phone number',
      },
    },

    // Location Info
    {
      name: 'city',
      type: 'text',
      admin: {
        description: 'City from form or detected',
      },
    },
    {
      name: 'state',
      type: 'text',
      admin: {
        description: 'State abbreviation',
      },
    },

    // Service Interest
    {
      name: 'service',
      type: 'text',
      admin: {
        description: 'Service interested in',
      },
    },

    // Message
    {
      name: 'message',
      type: 'textarea',
      admin: {
        description: 'Lead message or notes',
      },
    },

    // Metadata
    {
      name: 'source',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Page URL where lead was submitted',
        readOnly: true,
      },
    },
    {
      name: 'ipAddress',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'IP address',
        readOnly: true,
      },
    },
    {
      name: 'userAgent',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Browser user agent',
        readOnly: true,
      },
    },

    // CRM Status
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Qualified', value: 'qualified' },
        { label: 'Converted', value: 'converted' },
        { label: 'Lost', value: 'lost' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: {
        description: 'Internal notes about this lead',
      },
    },
  ],
  timestamps: true,
}
