import Link from "next/link";

export default function StrategyDPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-700 to-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold">D</span>
            </div>
            <div>
              <p className="text-gray-300 text-sm font-medium tracking-wider">
                STRATEGY OPTION
              </p>
              <h1 className="text-4xl md:text-5xl font-bold font-serif">
                The Authority Builder
              </h1>
            </div>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            Content Marketing: Content → Authority → Organic traffic → Test
            purchase
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-100 rounded-xl p-8 border-2 border-gray-300">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">1</div>
              <h3 className="font-bold text-lg mb-3">Content Creation</h3>
              <p className="text-slate-600 leading-relaxed">LinkedIn articles, podcasts, YouTube, blogs, social media.</p>
            </div>
            <div className="bg-gray-100 rounded-xl p-8 border-2 border-gray-300">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">2</div>
              <h3 className="font-bold text-lg mb-3">Build Authority</h3>
              <p className="text-slate-600 leading-relaxed">Become the expert people seek out for health insights.</p>
            </div>
            <div className="bg-gray-100 rounded-xl p-8 border-2 border-gray-300">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">3</div>
              <h3 className="font-bold text-lg mb-3">Organic Traffic</h3>
              <p className="text-slate-600 leading-relaxed">People come pre-sold, ready to buy tests.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-lg mb-4 text-green-800">✓ Pros</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Highest trust (people seek YOU out)</li>
                <li>• Organic traffic is free</li>
                <li>• Compound effect over time</li>
                <li>• Asset-building (content lives forever)</li>
                <li>• Long-term brand value</li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-bold text-lg mb-4 text-red-800">✗ Cons</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Slow (3-6 months minimum)</li>
                <li>• Content-intensive</li>
                <li>• Requires consistency</li>
                <li>• No overnight results</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Best For</h2>
          <div className="bg-white rounded-xl p-8 border-2 border-slate-200">
            <p className="text-lg text-slate-700 mb-6">
              Long-term brand building. Ideal when you want to{" "}
              <strong>build lasting authority</strong> and have patience for
              organic growth.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Perfect When You Have:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• 3-6 month timeline</li>
                  <li>• Consistency capacity</li>
                  <li>• Enjoy content creation</li>
                  <li>• Strong expertise to share</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Challenges When:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• You need sales this month</li>
                  <li>• You hate writing/content</li>
                  <li>• You lack specialized knowledge</li>
                  <li>• You want quick wins</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-gray-700 to-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Ready to See the 30-Day Action Plan?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Daily tasks, tools, KPIs, and insights to implement the Authority
            Builder strategy
          </p>
          <Link
            href="/plan/authority/30day"
            className="inline-block bg-white text-gray-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg"
          >
            See 30-Day Strategy Breakdown →
          </Link>
        </div>
      </section>
    </div>
  );
}
