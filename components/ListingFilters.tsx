'use client'

import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'

const propertyTypes = ['house', 'condo', 'townhome', 'commercial', 'land']
const amenities      = ['Pool', 'Garage', 'AC', 'Beach Access', 'Fireplace', 'Smart Home', 'Mountain Views', 'Concierge']

interface Filters {
  types:      string[]
  minPrice:   number
  maxPrice:   number
  minBeds:    number
  minBaths:   number
  minSqft:    number
  amenities:  string[]
}

interface ListingFiltersProps {
  onFilter: (filters: Filters) => void
}

export default function ListingFilters({ onFilter }: ListingFiltersProps) {
  const [types,     setTypes]     = useState<string[]>([])
  const [minPrice,  setMinPrice]  = useState(0)
  const [maxPrice,  setMaxPrice]  = useState(5000000)
  const [minBeds,   setMinBeds]   = useState(0)
  const [minBaths,  setMinBaths]  = useState(0)
  const [minSqft,   setMinSqft]   = useState(0)
  const [selected,  setSelected]  = useState<string[]>([])
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleType = (t: string) =>
    setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))

  const toggleAmenity = (a: string) =>
    setSelected((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]))

  const apply = () => {
    onFilter({ types, minPrice, maxPrice, minBeds, minBaths, minSqft, amenities: selected })
    setMobileOpen(false)
  }

  const reset = () => {
    setTypes([]); setMinPrice(0); setMaxPrice(5000000)
    setMinBeds(0); setMinBaths(0); setMinSqft(0); setSelected([])
    onFilter({ types: [], minPrice: 0, maxPrice: 5000000, minBeds: 0, minBaths: 0, minSqft: 0, amenities: [] })
  }

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-playfair font-bold text-lg text-navy">Filters</h3>
        <button onClick={reset} className="text-xs text-navy/50 hover:text-gold transition-colors flex items-center gap-1">
          <X className="w-3 h-3" /> Clear All
        </button>
      </div>

      {/* Property Type */}
      <div>
        <h4 className="text-sm font-semibold text-navy mb-3">Property Type</h4>
        <div className="space-y-2">
          {propertyTypes.map((t) => (
            <label key={t} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                  types.includes(t) ? 'bg-gold border-gold' : 'border-gray-300 group-hover:border-gold'
                }`}
                onClick={() => toggleType(t)}
              >
                {types.includes(t) && <div className="w-2 h-2 bg-navy rounded-sm" />}
              </div>
              <span className="text-sm text-navy/70 capitalize group-hover:text-navy transition-colors" onClick={() => toggleType(t)}>
                {t}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-semibold text-navy mb-3">Price Range</h4>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-navy/50 mb-1 block">Min Price: ${minPrice.toLocaleString()}</label>
            <input
              type="range" min={0} max={5000000} step={50000}
              value={minPrice}
              onChange={(e) => setMinPrice(+e.target.value)}
              className="w-full h-1.5 bg-gray-200 rounded appearance-none cursor-pointer accent-gold"
            />
          </div>
          <div>
            <label className="text-xs text-navy/50 mb-1 block">Max Price: ${maxPrice.toLocaleString()}</label>
            <input
              type="range" min={0} max={5000000} step={50000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)}
              className="w-full h-1.5 bg-gray-200 rounded appearance-none cursor-pointer accent-gold"
            />
          </div>
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <h4 className="text-sm font-semibold text-navy mb-3">Min Bedrooms</h4>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setMinBeds(n)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-all ${
                minBeds === n ? 'bg-gold text-navy' : 'bg-gray-100 text-navy/60 hover:bg-gray-200'
              }`}
            >
              {n === 0 ? 'Any' : n === 5 ? '5+' : n}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <h4 className="text-sm font-semibold text-navy mb-3">Min Bathrooms</h4>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => setMinBaths(n)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-all ${
                minBaths === n ? 'bg-gold text-navy' : 'bg-gray-100 text-navy/60 hover:bg-gray-200'
              }`}
            >
              {n === 0 ? 'Any' : n === 4 ? '4+' : n}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h4 className="text-sm font-semibold text-navy mb-3">Amenities</h4>
        <div className="flex flex-wrap gap-2">
          {amenities.map((a) => (
            <button
              key={a}
              onClick={() => toggleAmenity(a)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                selected.includes(a)
                  ? 'bg-gold/10 border-gold text-gold font-semibold'
                  : 'border-gray-200 text-navy/50 hover:border-gold/50'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Apply */}
      <button
        onClick={apply}
        className="w-full bg-navy text-white font-semibold py-3 rounded-xl hover:bg-gold hover:text-navy transition-all duration-200"
      >
        Apply Filters
      </button>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="flex items-center gap-2 px-4 py-2.5 border-2 border-navy rounded-xl text-navy font-semibold text-sm hover:bg-navy hover:text-white transition-all"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters {types.length + selected.length > 0 && `(${types.length + selected.length})`}
        </button>

        {mobileOpen && (
          <div className="mt-4 p-5 bg-white rounded-2xl shadow-xl border border-gray-100">
            <FilterPanel />
          </div>
        )}
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:block p-6 bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-24">
        <FilterPanel />
      </div>
    </>
  )
}
