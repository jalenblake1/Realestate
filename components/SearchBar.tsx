'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Home, DollarSign } from 'lucide-react'

const propertyTypes = [
  { value: 'all',        label: 'All Types' },
  { value: 'house',      label: 'House' },
  { value: 'condo',      label: 'Condo' },
  { value: 'townhome',   label: 'Townhome' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'land',       label: 'Land' },
]

const priceRanges = [
  { value: 'all',       label: 'Any Price' },
  { value: '0-500000',  label: 'Under $500K' },
  { value: '500000-1000000',  label: '$500K – $1M' },
  { value: '1000000-2000000', label: '$1M – $2M' },
  { value: '2000000-999999999', label: '$2M+' },
]

interface SearchBarProps {
  variant?: 'hero' | 'inline'
}

export default function SearchBar({ variant = 'hero' }: SearchBarProps) {
  const router = useRouter()
  const [location, setLocation]   = useState('')
  const [propType, setPropType]   = useState('all')
  const [priceRange, setPriceRange] = useState('all')

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (location)           params.set('location', location)
    if (propType !== 'all') params.set('type', propType)
    if (priceRange !== 'all') params.set('price', priceRange)
    router.push(`/listings?${params.toString()}`)
  }

  const isHero = variant === 'hero'

  return (
    <div
      className={`flex flex-col md:flex-row gap-2 ${
        isHero
          ? 'bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-2xl shadow-2xl'
          : 'bg-white border border-gray-200 p-2 rounded-xl shadow-lg'
      }`}
    >
      {/* Location */}
      <div className={`flex items-center gap-3 flex-1 px-4 py-3 rounded-xl ${isHero ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-50 hover:bg-gray-100'} transition-colors`}>
        <MapPin className={`w-5 h-5 shrink-0 ${isHero ? 'text-gold' : 'text-gold'}`} />
        <div className="min-w-0">
          <label className={`block text-xs font-semibold mb-0.5 ${isHero ? 'text-white/70' : 'text-navy/50'}`}>
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="City, neighborhood, or ZIP"
            className={`block w-full text-sm font-medium bg-transparent outline-none placeholder:opacity-50 ${
              isHero ? 'text-white placeholder:text-white/50' : 'text-navy placeholder:text-navy/40'
            }`}
          />
        </div>
      </div>

      {/* Type */}
      <div className={`flex items-center gap-3 flex-1 px-4 py-3 rounded-xl ${isHero ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-50 hover:bg-gray-100'} transition-colors`}>
        <Home className={`w-5 h-5 shrink-0 ${isHero ? 'text-gold' : 'text-gold'}`} />
        <div className="min-w-0 w-full">
          <label className={`block text-xs font-semibold mb-0.5 ${isHero ? 'text-white/70' : 'text-navy/50'}`}>
            Property Type
          </label>
          <select
            value={propType}
            onChange={(e) => setPropType(e.target.value)}
            className={`block w-full text-sm font-medium bg-transparent outline-none cursor-pointer ${
              isHero ? 'text-white' : 'text-navy'
            }`}
          >
            {propertyTypes.map(({ value, label }) => (
              <option key={value} value={value} className="text-navy">
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price */}
      <div className={`flex items-center gap-3 flex-1 px-4 py-3 rounded-xl ${isHero ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-50 hover:bg-gray-100'} transition-colors`}>
        <DollarSign className={`w-5 h-5 shrink-0 ${isHero ? 'text-gold' : 'text-gold'}`} />
        <div className="min-w-0 w-full">
          <label className={`block text-xs font-semibold mb-0.5 ${isHero ? 'text-white/70' : 'text-navy/50'}`}>
            Price Range
          </label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className={`block w-full text-sm font-medium bg-transparent outline-none cursor-pointer ${
              isHero ? 'text-white' : 'text-navy'
            }`}
          >
            {priceRanges.map(({ value, label }) => (
              <option key={value} value={value} className="text-navy">
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Search button */}
      <button
        onClick={handleSearch}
        className="flex items-center justify-center gap-2 bg-gold text-navy font-bold px-8 py-3.5 rounded-xl hover:bg-gold-600 active:scale-95 transition-all duration-200 shrink-0 shadow-lg shadow-gold/20"
      >
        <Search className="w-5 h-5" />
        <span>Search</span>
      </button>
    </div>
  )
}
