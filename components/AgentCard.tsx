import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, Star } from 'lucide-react'
import { Agent } from '@/lib/types'

interface AgentCardProps {
  agent: Agent
  className?: string
}

export default function AgentCard({ agent, className = '' }: AgentCardProps) {
  const { name, title, photo, phone, email, listings, specialty } = agent

  return (
    <div className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${className}`}>
      {/* Photo */}
      <div className="relative h-64 overflow-hidden bg-navy/10">
        <Image
          src={photo}
          alt={name}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-1 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-gold text-gold" />
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-playfair text-xl font-bold text-navy mb-0.5">{name}</h3>
        <p className="text-gold text-sm font-semibold mb-3">{title}</p>

        <span className="inline-block text-xs bg-navy/5 text-navy/60 px-3 py-1 rounded-full mb-4">
          {specialty}
        </span>

        <div className="flex items-center justify-between text-sm text-navy/60 mb-5 py-3 border-t border-gray-100">
          <span>
            <span className="font-bold text-navy text-lg">{listings}</span> Active Listings
          </span>
        </div>

        <div className="space-y-2">
          <Link
            href={`tel:${phone}`}
            className="flex items-center gap-3 text-sm text-navy/60 hover:text-gold transition-colors"
          >
            <Phone className="w-4 h-4 text-gold" />
            {phone}
          </Link>
          <Link
            href={`mailto:${email}`}
            className="flex items-center gap-3 text-sm text-navy/60 hover:text-gold transition-colors"
          >
            <Mail className="w-4 h-4 text-gold" />
            {email}
          </Link>
        </div>

        <Link
          href="/contact"
          className="mt-5 flex items-center justify-center w-full py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-gold hover:text-navy transition-all duration-200"
        >
          Contact Agent
        </Link>
      </div>
    </div>
  )
}
