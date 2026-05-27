'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, Building2, Layers, Briefcase, TreePine } from 'lucide-react'

const categories = [
  {
    icon: Home,
    label: 'Houses',
    count: 142,
    type: 'house',
    color: 'from-blue-500/20 to-blue-600/10',
    description: 'Single-family homes',
  },
  {
    icon: Building2,
    label: 'Condos',
    count: 89,
    type: 'condo',
    color: 'from-purple-500/20 to-purple-600/10',
    description: 'Urban high-rises',
  },
  {
    icon: Layers,
    label: 'Townhomes',
    count: 67,
    type: 'townhome',
    color: 'from-emerald-500/20 to-emerald-600/10',
    description: 'Multi-floor living',
  },
  {
    icon: Briefcase,
    label: 'Commercial',
    count: 34,
    type: 'commercial',
    color: 'from-amber-500/20 to-amber-600/10',
    description: 'Offices & retail',
  },
  {
    icon: TreePine,
    label: 'Land',
    count: 28,
    type: 'land',
    color: 'from-green-500/20 to-green-600/10',
    description: 'Lots & acreage',
  },
]

export default function PropertyCategories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-3 block">Explore by Type</span>
          <h2 className="section-heading">
            Browse <span className="text-gold">Categories</span>
          </h2>
          <span className="divider-gold mt-4 mx-auto block" />
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map(({ icon: Icon, label, count, type, color, description }, i) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                href={`/listings?type=${type}`}
                className="group flex flex-col items-center text-center p-6 rounded-2xl border-2 border-transparent bg-gray-50 hover:border-gold hover:bg-gold/5 hover:shadow-lg hover:shadow-gold/10 transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-navy" />
                </div>
                <span className="font-playfair font-bold text-navy text-lg mb-1 group-hover:text-gold transition-colors">
                  {label}
                </span>
                <span className="text-sm text-navy/50 mb-2">{description}</span>
                <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                  {count} listings
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
