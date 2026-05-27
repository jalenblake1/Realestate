'use client'

import { motion } from 'framer-motion'
import { Search, CalendarCheck, KeyRound } from 'lucide-react'

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Search & Discover',
    description:
      'Browse our curated listings filtered by location, type, and budget. Use our advanced search to narrow down your perfect match from 500+ properties.',
  },
  {
    icon: CalendarCheck,
    step: '02',
    title: 'Schedule a Tour',
    description:
      'Book an in-person or virtual tour with one of our expert agents. We accommodate your schedule and make the viewing experience effortless.',
  },
  {
    icon: KeyRound,
    step: '03',
    title: 'Close with Confidence',
    description:
      'Our team handles negotiations, paperwork, and every detail of the closing process — so you can focus on imagining life in your new home.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 block text-gold">Simple Process</span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight">
            How It <span className="text-gold">Works</span>
          </h2>
          <span className="divider-gold mt-4 mx-auto block" />
          <p className="text-white/60 mt-6 max-w-xl mx-auto">
            From first search to final handshake, we make the real estate journey clear, guided, and stress-free.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-14 left-1/3 right-1/3 h-px bg-gradient-to-r from-gold/30 via-gold to-gold/30 pointer-events-none" />

          {steps.map(({ icon: Icon, step, title, description }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Step number ring */}
              <div className="relative mb-6">
                <div className="w-28 h-28 rounded-full border-2 border-gold/20 flex items-center justify-center bg-navy group-hover:border-gold/60 transition-colors duration-300">
                  <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-gold" />
                  </div>
                </div>
                <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gold text-navy text-xs font-bold flex items-center justify-center">
                  {step}
                </span>
              </div>

              <h3 className="font-playfair text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
                {title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
