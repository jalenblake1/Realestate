'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Phone, Mail, Send, CheckCircle, Star } from 'lucide-react'
import { Agent } from '@/lib/types'

interface ContactAgentProps {
  agent: Agent
  propertyTitle: string
}

export default function ContactAgent({ agent, propertyTitle }: ContactAgentProps) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent]   = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-28">
      {/* Agent header */}
      <div className="bg-navy p-6 text-center">
        <div className="relative w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden ring-3 ring-gold/40">
          <Image src={agent.photo} alt={agent.name} fill className="object-cover" sizes="80px" />
        </div>
        <h3 className="font-playfair font-bold text-white text-lg">{agent.name}</h3>
        <p className="text-gold text-sm mb-2">{agent.title}</p>
        <div className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-gold text-gold" />
          ))}
        </div>
      </div>

      {/* Contact links */}
      <div className="flex border-b border-gray-100">
        <a
          href={`tel:${agent.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-all"
        >
          <Phone className="w-4 h-4" /> Call
        </a>
        <div className="w-px bg-gray-100" />
        <a
          href={`mailto:${agent.email}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-all"
        >
          <Mail className="w-4 h-4" /> Email
        </a>
      </div>

      {/* Contact form */}
      <div className="p-5">
        {!sent ? (
          <>
            <h4 className="font-semibold text-navy mb-4 text-sm">Send a Message</h4>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text" required placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:border-gold focus:outline-none transition-colors"
              />
              <input
                type="email" required placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:border-gold focus:outline-none transition-colors"
              />
              <input
                type="tel" placeholder="Phone (optional)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:border-gold focus:outline-none transition-colors"
              />
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={`I'm interested in "${propertyTitle.slice(0, 40)}..."`}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:border-gold focus:outline-none transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gold text-navy font-bold py-3 rounded-xl hover:bg-gold-600 active:scale-95 transition-all"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <p className="font-semibold text-navy">Message Sent!</p>
            <p className="text-sm text-navy/50 mt-1">
              {agent.name} will respond within 24 hours.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
