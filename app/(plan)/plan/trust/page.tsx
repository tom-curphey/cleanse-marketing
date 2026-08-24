import Link from 'next/link'

export default function StrategyAPage() {
  return (
    <div>
      {/* Hero Section - Primary Blue */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold">A</span>
            </div>
            <div>
              <p className="text-blue-200 text-sm font-medium tracking-wider">STRATEGY OPTION</p>
              <h1 className="text-4xl md:text-5xl font-bold font-serif">The Trust Ladder</h1>
            </div>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl">
            Email Nurture: Free lead magnet → Email sequence (10-14 days) → Test purchase
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">1</div>
              <h3 className="font-bold text-lg mb-3">Free Lead Magnet</h3>
              <p className="text-slate-600 leading-relaxed">Valuable free content captures email - guide, quiz, or resource.</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">2</div>
              <h3 className="font-bold text-lg mb-3">Email Nurture</h3>
              <p className="text-slate-600 leading-relaxed">10-14 day sequence builds trust through education and stories.</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">3</div>
              <h3 className="font-bold text-lg mb-3">Test Purchase</h3>
              <p className="text-slate-600 leading-relaxed">Warm audience converts to $595-840 DNA test purchase.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {/* Pros */}
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-lg mb-4 text-green-800">✓ Pros</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Scalable and automated</li>
                <li>• No human involvement required</li>
                <li>• Builds relationship gradually</li>
                <li>• Works while you sleep</li>
                <li>• Low customer acquisition cost at scale</li>
              </ul>
            </div>

            {/* Cons */}
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-bold text-lg mb-4 text-red-800">✗ Cons</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Still asking for $700 cold</li>
                <li>• Email open rates decay over time</li>
                <li>• Can take 2-3 weeks to convert</li>
                <li>• Requires consistent list-building</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Best For Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Best For</h2>
          <div className="bg-white rounded-xl p-8 border-2 border-slate-200">
            <p className="text-lg text-slate-700 mb-6">
              This strategy is ideal if you're looking for <strong>long-term, consistent lead flow</strong> and want to build an automated system that scales without requiring your personal time for each sale.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Perfect When You Have:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• Time to let sequences work (2-3 weeks)</li>
                  <li>• Budget for consistent ad spend</li>
                  <li>• Capacity to create email content</li>
                  <li>• A solid lead magnet idea</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Challenges When:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• You need sales this week</li>
                  <li>• Your team hates writing email</li>
                  <li>• You have no existing audience</li>
                  <li>• Your product isn't email-friendly</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">Ready to See the 30-Day Action Plan?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Daily tasks, tools, KPIs, and insights to implement the Trust Ladder strategy
          </p>
          <Link
            href="/plan/trust/30day"
            className="inline-block bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            See 30-Day Strategy Breakdown →
          </Link>
        </div>
      </section>
    </div>
  )
}
