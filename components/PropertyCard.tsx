'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Bed, Bath, Maximize2, ArrowRight } from 'lucide-react'
import { Property } from '@/lib/types'
import { formatPrice } from '@/lib/data'

interface PropertyCardProps {
  property: Property
  className?: string
}

export default function PropertyCard({ property, className = '' }: PropertyCardProps) {
  const [saved, setSaved] = useState(false)

  const { id, title, price, address, city, state, beds, baths, sqft, status, images, type } = property

  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Image */}
      <div className="relative h-60 overflow-hidden">
        <Image
          src={images[0]}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />

        {/* Status badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
              status === 'for-sale'
                ? 'bg-gold text-navy'
                : 'bg-navy text-white border border-gold/40'
            }`}
          >
            {status === 'for-sale' ? 'For Sale' : 'For Rent'}
          </span>
        </div>

        {/* Type badge */}
        <div className="absolute top-4 right-14">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white capitalize">
            {type}
          </span>
        </div>

        {/* Save button */}
        <button
          onClick={() => setSaved((s) => !s)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          aria-label={saved ? 'Unsave property' : 'Save property'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${saved ? 'fill-red-500 text-red-500' : 'text-navy/60'}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-baseline justify-between mb-2">
          <span className="font-playfair text-2xl font-bold text-navy">
            {formatPrice(price, status)}
          </span>
          {status === 'for-rent' && (
            <span className="text-xs text-navy/50 font-medium">per month</span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-navy text-base mb-1 line-clamp-1 group-hover:text-gold transition-colors">
          {title}
        </h3>

        {/* Address */}
        <p className="text-sm text-navy/50 mb-4">
          {address}, {city}, {state}
        </p>

        {/* Specs */}
        {(beds > 0 || baths > 0 || sqft > 0) && (
          <div className="flex items-center gap-4 py-4 border-t border-gray-100 mb-4 text-sm text-navy/60">
            {beds > 0 && (
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-gold" />
                <span>{beds} {beds === 1 ? 'Bed' : 'Beds'}</span>
              </div>
            )}
            {baths > 0 && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-gold" />
                <span>{baths} {baths === 1 ? 'Bath' : 'Baths'}</span>
              </div>
            )}
            {sqft > 0 && (
              <div className="flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4 text-gold" />
                <span>{sqft.toLocaleString()} sqft</span>
              </div>
            )}
          </div>
        )}

        {/* CTA */}
        <Link
          href={`/listings/${id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border-2 border-navy/10 text-navy text-sm font-semibold hover:bg-navy hover:text-white hover:border-navy transition-all duration-200 group/btn"
        >
          View Details
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </div>
  )
}
