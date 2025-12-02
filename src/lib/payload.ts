import { getPayload as getPayloadCMS } from 'payload'
import config from '../payload.config'

// Get Payload instance (works in both dev and production)
export async function getPayload() {
  return await getPayloadCMS({ config })
}

// Get all services
export async function getServices() {
  const payload = await getPayload()

  const services = await payload.find({
    collection: 'services',
    limit: 100,
    sort: 'name',
  })

  return services.docs
}

// Get single service by slug
export async function getServiceBySlug(slug: string) {
  const payload = await getPayload()

  const services = await payload.find({
    collection: 'services',
    where: {
      slug: { equals: slug },
    },
    limit: 1,
  })

  return services.docs[0] || null
}

// Get all locations
export async function getLocations() {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    limit: 500,
    sort: 'cityName',
  })

  return locations.docs
}

// Get locations by state
export async function getLocationsByState(stateAbbr: string) {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      stateAbbr: { equals: stateAbbr.toUpperCase() },
    },
    limit: 200,
    sort: 'cityName',
  })

  return locations.docs
}

// Get single location by slug
export async function getLocationBySlug(slug: string) {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      slug: { equals: slug },
    },
    limit: 1,
  })

  return locations.docs[0] || null
}

// Get all state pages
export async function getStatePages() {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'state-pages',
    where: {
      status: { equals: 'published' },
    },
    limit: 100,
    depth: 2, // Include related cities
  })

  return pages.docs
}

// Get state page by abbreviation
export async function getStatePageByAbbr(stateAbbr: string) {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'state-pages',
    where: {
      stateAbbr: { equals: stateAbbr.toUpperCase() },
    },
    limit: 1,
    depth: 2,
  })

  return pages.docs[0] || null
}

// Get all city pages
export async function getCityPages() {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'city-pages',
    where: {
      status: { equals: 'published' },
    },
    limit: 500,
    depth: 2,
  })

  return pages.docs
}

// Get city page by location ID
export async function getCityPageByLocation(locationId: string) {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'city-pages',
    where: {
      location: { equals: locationId },
    },
    limit: 1,
    depth: 2,
  })

  return pages.docs[0] || null
}

// Get all pillar pages
export async function getPillarPages() {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'pillar-pages',
    where: {
      status: { equals: 'published' },
    },
    limit: 100,
    depth: 2,
  })

  return pages.docs
}

// Get pillar page by service
export async function getPillarPageByService(serviceId: string) {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'pillar-pages',
    where: {
      service: { equals: serviceId },
    },
    limit: 1,
    depth: 2,
  })

  return pages.docs[0] || null
}

// Submit lead
export async function submitLead(data: {
  name?: string
  email?: string
  phone?: string
  city?: string
  state?: string
  service?: string
  message?: string
  source?: string
  ipAddress?: string
  userAgent?: string
}) {
  const payload = await getPayload()

  return payload.create({
    collection: 'leads',
    data: {
      ...data,
      status: 'new',
    },
  })
}

// Get site settings
export async function getSettings() {
  const payload = await getPayload()

  return payload.findGlobal({
    slug: 'settings',
  })
}
