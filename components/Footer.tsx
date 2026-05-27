import Link from 'next/link'
import { Home, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react'

const company = [
  { href: '/about',   label: 'About Us' },
  { href: '/listings', label: 'Browse Listings' },
  { href: '/contact', label: 'Contact' },
  { href: '#',        label: 'Careers' },
  { href: '#',        label: 'Press' },
]

const services = [
  { href: '#', label: 'Buy a Home' },
  { href: '#', label: 'Sell a Home' },
  { href: '#', label: 'Rent a Property' },
  { href: '#', label: 'Property Management' },
  { href: '#', label: 'Investment Advisory' },
]

const resources = [
  { href: '#', label: 'Market Reports' },
  { href: '#', label: 'Buyer\'s Guide' },
  { href: '#', label: 'Seller\'s Guide' },
  { href: '#', label: 'Mortgage Calculator' },
  { href: '#', label: 'Neighborhood Guides' },
]

const socials = [
  { Icon: Facebook,  href: '#', label: 'Facebook' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Twitter,   href: '#', label: 'Twitter' },
  { Icon: Linkedin,  href: '#', label: 'LinkedIn' },
  { Icon: Youtube,   href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-navy" />
              </div>
              <span className="font-playfair text-xl font-bold">
                Jay&apos;s <span className="text-gold">Estate</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Miami&apos;s premier luxury real estate firm, dedicated to finding exceptional homes
              for discerning clients since 2012.
            </p>
            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span>1200 Brickell Ave, Suite 800<br />Miami, FL 33131</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>(305) 555-0100</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>hello@jaysestate.com</span>
              </div>
            </div>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-5">Company</h4>
            <ul className="space-y-3">
              {company.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-gold transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-gold transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-5">Resources</h4>
            <ul className="space-y-3">
              {resources.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-gold transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Jay&apos;s Real Estate. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>
          <div className="flex gap-4 text-white/40 text-xs">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
