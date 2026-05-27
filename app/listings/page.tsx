'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { LayoutGrid, Map, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import PropertyCard from '@/components/PropertyCard'
import ListingFilters from '@/components/ListingFilters'
import SearchBar from '@/components/SearchBar'
import { properties } from '@/lib/data'
import { Property } from '@/lib/types'

const sortOptions = [
  { value: 'featured',   label: 'Featured First' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest',     label: 'Newest First' },
  { value: 'sqft-desc',  label: 'Largest First' },
]

const ITEMS_PER_PAGE = 9

interface Filters {
  types: string[]; minPrice: number; maxPrice: number
  minBeds: number; minBaths: number; minSqft: number; amenities: string[]
}

export default function ListingsPage() {
  const [view,    setView]    = useState<'grid' | 'map'>('grid')
  const [sort,    setSort]    = useState('featured')
  const [page,    setPage]    = useState(1)
  const [filters, setFilters] = useState<Filters>({
    types: [], minPrice: 0, maxPrice: 5000000, minBeds: 0, minBaths: 0, minSqft: 0, amenities: [],
  })

  const filtered = useMemo(() => {
    let result: Property[] = [...properties]

    if (filters.types.length)
      result = result.filter((p) => filters.types.includes(p.type))
    result = result.filter((p) => p.price >= filters.minPrice && p.price <= filters.maxPrice)
    if (filters.minBeds)  result = result.filter((p) => p.beds  >= filters.minBeds)
    if (filters.minBaths) result = result.filter((p) => p.baths >= filters.minBaths)
    if (filters.minSqft)  result = result.filter((p) => p.sqft  >= filters.minSqft)
    if (filters.amenities.length)
      result = result.filter((p) =>
        filters.amenities.every((a) => p.amenities.some((pa) => pa.toLowerCase() === a.toLowerCase()))
      )

    switch (sort) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'newest':     result.sort((a, b) => b.yearBuilt - a.yearBuilt); break
      case 'sqft-desc':  result.sort((a, b) => b.sqft - a.sqft); break
      default:           result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [filters, sort])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const handleFilter = (f: Filters) => { setFilters(f); setPage(1) }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Page header */}
      <div className="bg-navy py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-playfair text-4xl font-bold text-white mb-2">
            Property <span className="text-gold">Listings</span>
          </h1>
          <p className="text-white/60 mb-8">
            Explore {properties.length} available properties
          </p>
          <SearchBar variant="inline" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <ListingFilters onFilter={handleFilter} />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-navy/60 text-sm">
                <span className="font-bold text-navy">{filtered.length}</span> properties found
              </p>
              <div className="flex items-center gap-3">
                {/* Sort */}
                <div className="flex items-center gap-2 text-sm">
                  <ArrowUpDown className="w-4 h-4 text-navy/40" />
                  <select
                    value={sort}
                    onChange={(e) => { setSort(e.target.value); setPage(1) }}
                    className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-navy text-sm focus:outline-none focus:border-gold"
                  >
                    {sortOptions.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                {/* View toggle */}
                <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-2.5 ${view === 'grid' ? 'bg-navy text-white' : 'bg-white text-navy/50 hover:bg-gray-50'} transition-colors`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setView('map')}
                    className={`p-2.5 ${view === 'map' ? 'bg-navy text-white' : 'bg-white text-navy/50 hover:bg-gray-50'} transition-colors`}
                    aria-label="Map view"
                  >
                    <Map className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            {view === 'grid' ? (
              <>
                {paginated.length === 0 ? (
                  <div className="text-center py-24 text-navy/40">
                    <SlidersHorizontal className="w-12 h-12 mx-auto mb-4 opacity-40" />
                    <p className="text-lg font-medium">No properties match your filters</p>
                    <p className="text-sm mt-1">Try adjusting your search criteria</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {paginated.map((property, i) => (
                      <motion.div
                        key={property.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.06 }}
                      >
                        <PropertyCard property={property} />
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-navy disabled:opacity-40 hover:border-gold hover:text-gold transition-colors"
                    >
                      Previous
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                          page === i + 1
                            ? 'bg-gold text-navy font-bold'
                            : 'border border-gray-200 text-navy hover:border-gold hover:text-gold'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-navy disabled:opacity-40 hover:border-gold hover:text-gold transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Map placeholder */
              <div className="relative h-[600px] rounded-2xl overflow-hidden bg-gray-200 border border-gray-200">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1200&q=60')",
                    filter: 'saturate(0.6)',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/95 backdrop-blur rounded-2xl p-8 text-center shadow-xl max-w-sm">
                    <Map className="w-12 h-12 text-gold mx-auto mb-4" />
                    <h3 className="font-playfair font-bold text-xl text-navy mb-2">
                      Interactive Map Coming Soon
                    </h3>
                    <p className="text-navy/60 text-sm">
                      Map view with live property pins will be available in the next update.
                    </p>
                    <button
                      onClick={() => setView('grid')}
                      className="mt-4 px-6 py-2.5 bg-gold text-navy font-semibold rounded-xl text-sm hover:bg-gold-600 transition-all"
                    >
                      Back to Grid
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
