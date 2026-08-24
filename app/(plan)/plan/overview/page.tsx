import Link from 'next/link'

export default function OverviewPage() {
  const strategies = [
    { letter: 'A', name: 'Trust Ladder', subtitle: 'Email Nurture', href: '/plan/trust', color: 'blue', description: 'Free lead magnet → Email sequence → Test purchase. Builds relationship gradually over 10-14 days.', tags: ['Scalable', 'Automated'] },
    { letter: 'B', name: 'Cashflow Creator', subtitle: 'Low-Ticket First', href: '/plan/cashflow', color: 'sky', description: 'Free lead magnet → $27-47 offer → Test purchase. Creates immediate revenue flow.', tags: ['Revenue Upfront', 'Segments Buyers'] },
    { letter: 'C', name: 'Human Connection', subtitle: 'Consultations', href: '/plan/human', color: 'purple', description: 'Free lead magnet → Book consultation → Test purchase. Humans build fastest trust.', tags: ['High Conversion', 'Personal'] },
    { letter: 'D', name: 'Authority Builder', subtitle: 'Content Marketing', href: '/plan/authority', color: 'gray', description: 'Content → Authority → Organic traffic → Purchase. Become the expert people seek out.', tags: ['High Trust', 'Long-term'] },
    { letter: 'E', name: 'Partnership Play', subtitle: 'Borrow Trust', href: '/plan/partner', color: 'emerald', description: 'Partner with practitioners → They recommend → Patients buy. Instant credibility transfer.', tags: ['Fast Scaling', 'Credibility'] },
  ]

  const colorClasses = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'hover:border-blue-500', tag: 'bg-blue-100 text-blue-700' },
    sky: { bg: 'bg-sky-100', text: 'text-sky-600', border: 'hover:border-sky-400', tag: 'bg-sky-100 text-sky-700' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'hover:border-purple-500', tag: 'bg-purple-100 text-purple-700' },
    gray: { bg: 'bg-gray-200', text: 'text-gray-800', border: 'hover:border-gray-700', tag: 'bg-gray-100 text-gray-700' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', border: 'hover:border-emerald-500', tag: 'bg-emerald-100 text-emerald-700' },
  }

  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-blue-400 text-sm md:text-base font-medium tracking-wider mb-4">STRATEGIC OPTIONS</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-6">Choose Your Growth Path</h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto">
            Five proven strategies for scaling Cleanse. Each has different trade-offs between speed, scalability, and resource requirements.
          </p>
        </div>

        {/* The Core Challenge */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-12 border border-white/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">The Core Strategic Challenge</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-blue-400 font-semibold mb-3">What We're Working With:</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• High-ticket product ($595-840 AUD)</li>
                <li>• Requires significant trust (health + genetics)</li>
                <li>• Value locked BEHIND purchase (can't show personalized results without buying)</li>
                <li>• One-time purchase with ongoing supplement revenue potential</li>
              </ul>
            </div>
            <div>
              <h3 className="text-amber-400 font-semibold mb-3">The Gap:</h3>
              <p className="text-slate-300 leading-relaxed">
                Why would a stranger spend $700 on a DNA test from a company they just discovered? The answer determines which strategy fits your situation.
              </p>
            </div>
          </div>
        </div>

        {/* Strategy Cards in One Row with Arrows */}
        <div className="flex items-center gap-4 overflow-x-auto pb-4 -mx-4 px-4">
          {strategies.map((strategy, index) => {
            const colors = colorClasses[strategy.color as keyof typeof colorClasses]
            return (
              <div key={strategy.href} className="flex items-center">
                <Link href={strategy.href} className={`bg-white rounded-xl p-6 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent ${colors.border} w-64 flex-shrink-0`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className={`${colors.text} font-bold text-xl`}>{strategy.letter}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{strategy.name}</h3>
                      <p className="text-sm text-slate-500">{strategy.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4">{strategy.description}</p>
                  <div className="flex items-center gap-2">
                    {strategy.tags.map((tag) => (
                      <span key={tag} className={`text-xs ${colors.tag} px-2 py-1 rounded`}>{tag}</span>
                    ))}
                  </div>
                </Link>
                {index < strategies.length - 1 && (
                  <svg className="w-8 h-8 text-white/50 flex-shrink-0 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                )}
              </div>
            )
          })}
        </div>

        {/* Next Steps */}
        <div className="mt-12 text-center">
          <p className="text-slate-300 mb-6">Click any strategy to see the full overview and 30-day action plan</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/plan/trust" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              View Trust Strategy →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
