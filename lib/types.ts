export interface Property {
  id: string
  title: string
  price: number
  address: string
  city: string
  state: string
  zip: string
  beds: number
  baths: number
  sqft: number
  yearBuilt: number
  type: 'house' | 'condo' | 'townhome' | 'commercial' | 'land'
  status: 'for-sale' | 'for-rent'
  images: string[]
  description: string
  features: string[]
  amenities: string[]
  agentId: string
  featured: boolean
  garage?: number
  pool?: boolean
  ac?: boolean
  lotSize?: number
}

export interface Agent {
  id: string
  name: string
  title: string
  photo: string
  phone: string
  email: string
  listings: number
  specialty: string
  bio: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  quote: string
  rating: number
  avatar: string
}

export type PropertyType = 'house' | 'condo' | 'townhome' | 'commercial' | 'land' | 'all'
export type PropertyStatus = 'for-sale' | 'for-rent' | 'all'
