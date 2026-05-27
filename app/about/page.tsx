import type { Metadata } from 'next'
import Image from 'next/image'
import { Shield, Heart, Trophy, Users, Award } from 'lucide-react'
import AgentCard from '@/components/AgentCard'
import { agents } from '@/lib/data'

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Jay's Real Estate — Miami's premier luxury real estate firm with 12+ years of excellence, a passionate team, and an unwavering commitment to our clients.",
}

const values = [
  {
    icon: Shield,
    title: 'Integrity First',
    description:
      'We operate with complete transparency. No hidden fees, no pressure tactics — just honest guidance and clear communication throughout your journey.',
  },
  {
    icon: Heart,
    title: 'Client-Centered',
    description:
      'Every decision we make is anchored in your best interest. We listen deeply, advise carefully, and advocate fiercely on your behalf.',
  },
  {
    icon: Trophy,
    title: 'Proven Excellence',
    description:
      '$2.4B in closed transactions and a 98% satisfaction rate aren\'t accidents — they\'re the result of relentless dedication to getting it right.',
  },
  {
    icon: Users,
    title: 'Community Rooted',
    description:
      'We\'ve called Miami home for over a decade. Our deep neighborhood knowledge and local relationships give clients an unmatchable edge.',
  },
]

const awards = [
  { year: '2024', title: '#1 Luxury Brokerage in Miami-Dade', org: 'South Florida Business Journal' },
  { year: '2023', title: 'Best Real Estate Agency', org: 'Miami New Times' },
  { year: '2023', title: 'Top Producer Award', org: 'National Association of Realtors' },
  { year: '2022', title: 'Excellence in Client Service', org: 'Real Estate Excellence Awards' },
  { year: '2021', title: 'Fastest Growing Agency', org: 'Florida Realtors Association' },
  { year: '2020', title: 'Community Leadership Award', org: 'Greater Miami Chamber of Commerce' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1920&q=80"
          alt="Our team"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <span className="section-label text-gold block mb-3">About Jay&apos;s Estate</span>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white leading-tight max-w-2xl">
            More Than Real Estate. <span className="text-gold">A Legacy of Trust.</span>
          </h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label mb-3 block">Our Story</span>
              <h2 className="section-heading mb-6">
                Founded on <span className="text-gold">Passion</span>,<br />Built on <span className="text-gold">Results</span>
              </h2>
              <span className="divider-gold mb-8 block" />
              <div className="space-y-4 text-navy/70 leading-relaxed">
                <p>
                  Jay&apos;s Real Estate was born in 2012 from a simple belief: buying or selling a home should
                  be one of life&apos;s great joys, not one of its greatest stresses. Our founder, Jay Williams,
                  set out to create a firm where every client felt genuinely cared for — not just transacted.
                </p>
                <p>
                  Starting with a single office in Brickell, we&apos;ve grown into Miami&apos;s most trusted luxury
                  real estate firm, with a team of 25+ specialists spanning residential, commercial, and
                  investment properties across South Florida and beyond.
                </p>
                <p>
                  Today, we&apos;ve closed over $2.4B in transactions, but what we&apos;re most proud of is the
                  families who&apos;ve found their forever homes and the investors who&apos;ve built generational
                  wealth — all with Jay&apos;s Estate by their side.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="Our office"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-8 -left-8 bg-gold text-navy p-6 rounded-2xl shadow-xl">
                <div className="font-playfair text-4xl font-bold">12+</div>
                <div className="text-sm font-semibold">Years of Excellence</div>
              </div>
              <div className="absolute -top-6 -right-6 bg-navy text-white p-4 rounded-2xl shadow-xl">
                <div className="font-playfair text-3xl font-bold">$2.4B</div>
                <div className="text-xs text-white/60">Closed Transactions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-off-white" style={{ background: 'var(--off-white)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label mb-3 block">What Drives Us</span>
            <h2 className="section-heading">
              Our Core <span className="text-gold">Values</span>
            </h2>
            <span className="divider-gold mt-4 mx-auto block" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-playfair font-bold text-lg text-navy mb-3">{title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label mb-3 block">The People Behind the Brand</span>
            <h2 className="section-heading">
              Meet Our <span className="text-gold">Team</span>
            </h2>
            <span className="divider-gold mt-4 mx-auto block" />
            <p className="text-navy/60 mt-6 max-w-xl mx-auto">
              Our agents bring decades of combined experience, local expertise, and a shared
              passion for transforming the real estate experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label text-gold mb-3 block">Recognition</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
              Awards & <span className="text-gold">Certifications</span>
            </h2>
            <span className="divider-gold mt-4 mx-auto block" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {awards.map(({ year, title, org }) => (
              <div
                key={title}
                className="flex items-start gap-4 bg-white/5 hover:bg-white/10 rounded-2xl p-5 border border-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="text-xs text-gold font-semibold">{year}</span>
                  <h4 className="text-white font-semibold mt-0.5">{title}</h4>
                  <p className="text-white/40 text-sm">{org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
