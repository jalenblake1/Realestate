'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Award, Users, Home } from 'lucide-react'

const stats = [
  { icon: Home,      value: '500+',  label: 'Active Listings',      suffix: '' },
  { icon: Award,     value: '12',    label: 'Years of Excellence',   suffix: '+' },
  { icon: Users,     value: '98',    label: 'Client Satisfaction',   suffix: '%' },
  { icon: TrendingUp,value: '$2.4B', label: 'In Closed Transactions',suffix: '' },
]

export default function StatsBar() {
  return (
    <section className="bg-navy relative overflow-hidden">
      {/* Subtle gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label, suffix }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gold/10 mb-4 group-hover:bg-gold/20 transition-colors">
                <Icon className="w-6 h-6 text-gold" />
              </div>
              <div className="font-playfair text-4xl font-bold text-white mb-1">
                {value}<span className="text-gold">{suffix}</span>
              </div>
              <div className="text-white/50 text-sm">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  )
}
