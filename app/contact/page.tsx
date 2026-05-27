'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

const propertyInterests = [
  'Buying a Home',
  'Selling a Home',
  'Renting a Property',
  'Commercial Real Estate',
  'Investment Property',
  'Property Valuation',
  'General Inquiry',
]

const officeInfo = [
  {
    icon: MapPin,
    title: 'Our Office',
    lines: ['1200 Brickell Ave, Suite 800', 'Miami, FL 33131'],
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Mon – Fri: 9AM – 7PM', 'Sat – Sun: 10AM – 5PM'],
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['(305) 555-0100', '(305) 555-0101 (After Hours)'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['hello@jaysestate.com', 'listings@jaysestate.com'],
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', interest: '', message: '',
  })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-navy py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <span className="section-label text-gold block mb-3">Get in Touch</span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Start a <span className="text-gold">Conversation</span>
          </h1>
          <p className="text-white/60 max-w-xl leading-relaxed">
            Whether you&apos;re buying, selling, or simply exploring your options — our team is ready
            to guide you with expertise and genuine care.
          </p>
        </div>
      </section>

      <section className="py-16 bg-off-white" style={{ background: 'var(--off-white)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="font-playfair text-2xl font-bold text-navy mb-2">Send Us a Message</h2>
              <p className="text-navy/50 text-sm mb-8">We respond to every inquiry within 24 hours.</p>

              {!sent ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Full Name *</label>
                      <input
                        type="text" required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy focus:border-gold focus:outline-none transition-colors placeholder:text-navy/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Email Address *</label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy focus:border-gold focus:outline-none transition-colors placeholder:text-navy/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy focus:border-gold focus:outline-none transition-colors placeholder:text-navy/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">I&apos;m Interested In</label>
                      <select
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy focus:border-gold focus:outline-none transition-colors bg-white"
                      >
                        <option value="" disabled>Select an option…</option>
                        {propertyInterests.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">Your Message *</label>
                    <textarea
                      required rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your real estate goals, timeline, budget, or any specific properties you&apos;ve seen…"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy focus:border-gold focus:outline-none transition-colors resize-none placeholder:text-navy/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gold text-navy font-bold py-4 rounded-xl hover:bg-gold-600 active:scale-[0.99] transition-all duration-200 shadow-lg shadow-gold/20"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-navy mb-3">
                    Message Received!
                  </h3>
                  <p className="text-navy/60 max-w-sm mx-auto">
                    Thank you for reaching out. A member of our team will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', interest: '', message: '' }) }}
                    className="mt-6 px-6 py-2.5 border-2 border-navy text-navy font-semibold rounded-xl hover:bg-navy hover:text-white transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>

            {/* Office info sidebar */}
            <div className="space-y-5">
              {/* Info cards */}
              {officeInfo.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy mb-1">{title}</h4>
                    {lines.map((line) => (
                      <p key={line} className="text-sm text-navy/60">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="relative h-48">
                  <Image
                    src="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=60"
                    alt="Office location map"
                    fill
                    className="object-cover"
                    style={{ filter: 'saturate(0.5)' }}
                    sizes="33vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/95 backdrop-blur rounded-xl px-4 py-3 text-center shadow">
                      <MapPin className="w-5 h-5 text-gold mx-auto mb-1" />
                      <p className="text-xs font-semibold text-navy">1200 Brickell Ave</p>
                      <p className="text-xs text-navy/50">Miami, FL 33131</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <a
                    href="#"
                    className="block w-full text-center text-sm font-semibold text-gold hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
