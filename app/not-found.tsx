import Link from 'next/link'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-playfair text-[160px] font-bold text-white/5 leading-none select-none mb-[-60px]">
          404
        </div>
        <div className="relative">
          <h1 className="font-playfair text-4xl font-bold text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-white/60 mb-10 max-w-sm mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-8 py-3.5 rounded-xl hover:bg-gold-600 transition-all"
            >
              <Home className="w-4 h-4" />
              Go Home
            </Link>
            <Link
              href="/listings"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white font-semibold px-8 py-3.5 rounded-xl hover:border-gold hover:text-gold transition-all"
            >
              <Search className="w-4 h-4" />
              Browse Listings
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
