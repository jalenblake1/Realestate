import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Bed, Bath, Maximize2, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import PropertyGallery from '@/components/PropertyGallery'
import ContactAgent from '@/components/ContactAgent'
import PropertyCard from '@/components/PropertyCard'
import {
  getPropertyById, getAgentById, getSimilarProperties, formatPrice, properties,
} from '@/lib/data'

interface Props {
  params: { id: string }
}

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = getPropertyById(params.id)
  if (!property) return { title: 'Property Not Found' }
  return {
    title: `${property.title} | ${formatPrice(property.price, property.status)}`,
    description: property.description.slice(0, 160),
  }
}

const tabs = ['Description', 'Features & Amenities', 'Floor Plan', 'Location']

export default function PropertyDetailPage({ params }: Props) {
  const property = getPropertyById(params.id)
  if (!property) notFound()

  const agent   = getAgentById(property.agentId)!
  const similar = getSimilarProperties(property, 3)

  const {
    title, price, address, city, state, zip, beds, baths, sqft,
    yearBuilt, status, type, description, features, amenities, garage, pool, ac,
  } = property

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-1.5 text-sm text-navy/50">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/listings" className="hover:text-gold transition-colors">Listings</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-navy font-medium line-clamp-1">{title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Gallery */}
        <div className="mb-10">
          <PropertyGallery images={property.images} title={title} />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: property details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                  status === 'for-sale' ? 'bg-gold text-navy' : 'bg-navy text-white'
                }`}>
                  {status === 'for-sale' ? 'For Sale' : 'For Rent'}
                </span>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-navy/60 capitalize">
                  {type}
                </span>
              </div>

              <h1 className="font-playfair text-3xl md:text-4xl font-bold text-navy mb-2 leading-tight">
                {title}
              </h1>

              <div className="flex items-center gap-1.5 text-navy/60 mb-4">
                <MapPin className="w-4 h-4 text-gold" />
                <span>{address}, {city}, {state} {zip}</span>
              </div>

              <div className="font-playfair text-4xl font-bold text-navy">
                {formatPrice(price, status)}
              </div>
            </div>

            {/* Specs grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Bed,       label: 'Bedrooms',  value: beds  > 0 ? beds  : 'N/A' },
                { icon: Bath,      label: 'Bathrooms', value: baths > 0 ? baths : 'N/A' },
                { icon: Maximize2, label: 'Sq Footage', value: sqft > 0 ? `${sqft.toLocaleString()} sqft` : 'N/A' },
                { icon: Calendar,  label: 'Year Built', value: yearBuilt > 0 ? yearBuilt : 'N/A' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white rounded-xl p-4 text-center border border-gray-100">
                  <Icon className="w-5 h-5 text-gold mx-auto mb-2" />
                  <div className="font-bold text-navy">{value}</div>
                  <div className="text-xs text-navy/50">{label}</div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {/* Tab nav */}
              <div className="flex border-b border-gray-100 overflow-x-auto">
                {tabs.map((tab, i) => (
                  <button
                    key={tab}
                    className={`px-5 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      i === 0
                        ? 'border-b-2 border-gold text-gold'
                        : 'text-navy/50 hover:text-navy'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab content (showing Description by default) */}
              <div className="p-6">
                <h3 className="font-playfair font-bold text-xl text-navy mb-4">About This Property</h3>
                <p className="text-navy/70 leading-relaxed mb-6">{description}</p>

                {/* Quick stats */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                  {garage !== undefined && garage > 0 && (
                    <div className="text-sm">
                      <span className="text-navy/50">Garage:</span>{' '}
                      <span className="font-semibold text-navy">{garage} cars</span>
                    </div>
                  )}
                  {pool && (
                    <div className="text-sm">
                      <span className="text-navy/50">Pool:</span>{' '}
                      <span className="font-semibold text-navy">Yes</span>
                    </div>
                  )}
                  {ac && (
                    <div className="text-sm">
                      <span className="text-navy/50">A/C:</span>{' '}
                      <span className="font-semibold text-navy">Yes</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h3 className="font-playfair font-bold text-xl text-navy mb-4">Features & Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                    <span className="text-sm text-navy/70">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h3 className="font-playfair font-bold text-xl text-navy mb-4">Amenities</h3>
              <div className="flex flex-wrap gap-2">
                {amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="text-sm px-3 py-1.5 bg-gold/10 text-gold font-medium rounded-full border border-gold/20"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h3 className="font-playfair font-bold text-xl text-navy mb-4">Location</h3>
              <div className="h-48 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden relative">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-60"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=60')", filter: 'saturate(0.5)' }}
                />
                <div className="relative bg-white/90 backdrop-blur rounded-xl px-5 py-3 text-center">
                  <MapPin className="w-5 h-5 text-gold mx-auto mb-1" />
                  <p className="text-sm font-semibold text-navy">{address}</p>
                  <p className="text-xs text-navy/60">{city}, {state} {zip}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: contact sidebar */}
          <div className="lg:col-span-1">
            <ContactAgent agent={agent} propertyTitle={title} />
          </div>
        </div>

        {/* Similar Listings */}
        {similar.length > 0 && (
          <section className="mt-16">
            <div className="mb-8">
              <span className="section-label mb-2 block">You May Also Like</span>
              <h2 className="section-heading">
                Similar <span className="text-gold">Properties</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
