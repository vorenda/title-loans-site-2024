import fs from 'fs'
import path from 'path'

// Types
export interface Service {
  id: number
  name: string
  slug: string
  category: string
  shortDescription: string
  longDescription: string
  typicalLoanRange: string
  typicalAPRRange: string
  termLength: string
  keyBenefits: string[]
}

export interface Location {
  city: string
  state: string
  stateCode: string
  slug: string
  county: string
  areaCode: string
  phone: string
  coordinates: {
    latitude: number
    longitude: number
  }
}

export interface StateData {
  name: string
  slug: string
  stateCode: string
  cities: Location[]
  compliance?: StateCompliance
}

export interface StateCompliance {
  stateName: string
  stateCode: string
  regulatoryBody: string
  regulatoryUrl: string
  maxAPR: string
  rateStructure: string[]
  consumerProtections: string[]
  disclaimer: string
}

export interface CityPageData {
  cityName: string
  stateAbbr: string
  stateFull: string
  slug: string
  county: string
  areaCode: string
  metaTitle: string
  metaDescription: string
  headline: string
  subheadline: string
  heroContent: string
  localProofSection: {
    headline: string
    directions: string
    landmarks: string[]
    highways: string
    majorExits: string
    neighbors: string
    neighborhoodName: string
    hours: Record<string, string>
  }
  servicesSection: {
    headline: string
    intro: string
    services: Array<{
      name: string
      slug: string
      description: string
    }>
  }
  nap: {
    name: string
    street: string
    city: string
    state: string
    zip: string
    phone: string
    formattedPhone: string
    formattedAddress: string
    coordinates: {
      latitude: number
      longitude: number
    }
    mapUrl: string
  }
  complianceSection: {
    headline: string
    subheading: string
    intro: string
    keyProtections: string[]
    whatToKnow: Array<{
      title: string
      content: string
    }>
    verifyLicense: {
      heading: string
      content: string
      steps: string[]
    }
    regulatoryBody: string
    regulatoryUrl: string
    contactPhone?: string
    disclaimer: string
  }
  faqSection: Array<{
    question: string
    answer: string
  }>
  nearbyLocations: {
    headline: string
    intro: string
    cities: Array<{
      name: string
      slug: string
      description?: string
      url?: string
    }>
  }
  ctaSection: {
    headline: string
    subheadline: string
    primaryCta: {
      text: string
      url: string
    }
    secondaryCta: {
      text: string
      url: string
    }
    address?: string
  }
  schema: Record<string, unknown>
}

// Data directory path
const DATA_DIR = path.join(process.cwd(), 'data')

// Load service schema
export async function getAllServices(): Promise<Service[]> {
  try {
    const schemaPath = path.join(process.cwd(), '..', 'service-schema-template.json')
    const data = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'))
    return data.services || []
  } catch (error) {
    console.error('Error loading services:', error)
    return []
  }
}

export async function getService(slug: string): Promise<Service | null> {
  const services = await getAllServices()
  return services.find(s => s.slug === slug) || null
}

// Load locations data
export async function getAllLocations(): Promise<Location[]> {
  try {
    const locationsPath = path.join(DATA_DIR, 'locations-all.json')
    const data = JSON.parse(fs.readFileSync(locationsPath, 'utf-8'))
    return data.locations || []
  } catch (error) {
    console.error('Error loading locations:', error)
    return []
  }
}

// Get all states with their cities
export async function getAllStates(): Promise<StateData[]> {
  const locations = await getAllLocations()
  const compliance = await getComplianceData()

  const stateMap = new Map<string, StateData>()

  for (const loc of locations) {
    const stateSlug = loc.state.toLowerCase().replace(/\s+/g, '-')

    if (!stateMap.has(stateSlug)) {
      stateMap.set(stateSlug, {
        name: loc.state,
        slug: stateSlug,
        stateCode: loc.stateCode,
        cities: [],
        compliance: compliance.find(c => c.stateCode === loc.stateCode)
      })
    }

    stateMap.get(stateSlug)!.cities.push(loc)
  }

  return Array.from(stateMap.values())
}

// Get single state with cities
export async function getState(slug: string): Promise<StateData | null> {
  const states = await getAllStates()
  return states.find(s => s.slug === slug) || null
}

// Load compliance data
export async function getComplianceData(): Promise<StateCompliance[]> {
  try {
    const compliancePath = path.join(DATA_DIR, 'compliance-all.json')
    const data = JSON.parse(fs.readFileSync(compliancePath, 'utf-8'))

    // Handle both array and object formats
    if (Array.isArray(data.states)) {
      return data.states
    }

    // Convert object to array if states is an object keyed by state code
    if (data.states && typeof data.states === 'object') {
      return Object.entries(data.states).map(([stateCode, stateData]) => ({
        stateName: (stateData as Record<string, unknown>).stateFull as string || stateCode,
        stateCode: stateCode,
        regulatoryBody: (stateData as Record<string, unknown>).regulatoryBody as string || '',
        regulatoryUrl: (stateData as Record<string, unknown>).website as string || '',
        maxAPR: (stateData as Record<string, unknown>).maxAPR as string || '',
        rateStructure: [],
        consumerProtections: (stateData as Record<string, unknown>).keyProtections as string[] || [],
        disclaimer: data.globalDisclaimer || ''
      }))
    }

    return []
  } catch (error) {
    console.error('Error loading compliance data:', error)
    return []
  }
}

// Get compliance for specific state
export async function getStateCompliance(stateCode: string): Promise<StateCompliance | null> {
  const compliance = await getComplianceData()
  return compliance.find(c => c.stateCode === stateCode) || null
}

// Load city page data
export async function getCityPage(stateSlug: string, citySlug: string): Promise<CityPageData | null> {
  try {
    // Try different filename patterns
    const patterns = [
      `${citySlug}-${stateSlug.substring(0, 2)}.json`,
      `${citySlug}.json`,
    ]

    for (const pattern of patterns) {
      const cityPath = path.join(DATA_DIR, 'city-pages', pattern)
      if (fs.existsSync(cityPath)) {
        return JSON.parse(fs.readFileSync(cityPath, 'utf-8'))
      }
    }

    // Search for matching file
    const cityPagesDir = path.join(DATA_DIR, 'city-pages')
    const files = fs.readdirSync(cityPagesDir)

    for (const file of files) {
      if (file.includes(citySlug)) {
        const cityPath = path.join(cityPagesDir, file)
        return JSON.parse(fs.readFileSync(cityPath, 'utf-8'))
      }
    }

    return null
  } catch (error) {
    console.error('Error loading city page:', error)
    return null
  }
}

// Get all city pages for a state
export async function getCitiesByState(stateSlug: string): Promise<CityPageData[]> {
  try {
    const cityPagesDir = path.join(DATA_DIR, 'city-pages')
    const files = fs.readdirSync(cityPagesDir)
    const stateCode = stateSlug === 'california' ? 'ca' : stateSlug === 'florida' ? 'fl' : stateSlug.substring(0, 2)

    const cityPages: CityPageData[] = []

    for (const file of files) {
      if (file.endsWith(`-${stateCode}.json`)) {
        const cityPath = path.join(cityPagesDir, file)
        const data = JSON.parse(fs.readFileSync(cityPath, 'utf-8'))
        cityPages.push(data)
      }
    }

    return cityPages
  } catch (error) {
    console.error('Error loading cities by state:', error)
    return []
  }
}

// Get all city pages
export async function getAllCityPages(): Promise<CityPageData[]> {
  try {
    const cityPagesDir = path.join(DATA_DIR, 'city-pages')
    const files = fs.readdirSync(cityPagesDir)

    const cityPages: CityPageData[] = []

    for (const file of files) {
      if (file.endsWith('.json')) {
        const cityPath = path.join(cityPagesDir, file)
        const data = JSON.parse(fs.readFileSync(cityPath, 'utf-8'))
        cityPages.push(data)
      }
    }

    return cityPages
  } catch (error) {
    console.error('Error loading all city pages:', error)
    return []
  }
}

// Navigation data for header/footer
export interface NavigationData {
  services: Array<{ name: string; slug: string }>
  states: Array<{ name: string; slug: string; cityCount: number }>
}

export async function getNavigationData(): Promise<NavigationData> {
  const services = await getAllServices()
  const states = await getAllStates()

  return {
    services: services.slice(0, 7).map(s => ({
      name: s.name,
      slug: s.slug
    })),
    states: states.map(s => ({
      name: s.name,
      slug: s.slug,
      cityCount: s.cities.length
    }))
  }
}

// Business info
export const BUSINESS_INFO = {
  name: 'Quick Title Loans',
  phone: '', // Use local numbers from city pages - see /locations
  email: 'info@quicktitleloans.com',
  hours: {
    weekday: '9:00 AM - 6:00 PM',
    saturday: '10:00 AM - 4:00 PM',
    sunday: 'Closed'
  }
}
