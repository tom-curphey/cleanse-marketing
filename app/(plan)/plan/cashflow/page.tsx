import Link from "next/link";

export default function StrategyBPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-sky-500 to-sky-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold">B</span>
            </div>
            <div>
              <p className="text-sky-200 text-sm font-medium tracking-wider">
                STRATEGY OPTION
              </p>
              <h1 className="text-4xl md:text-5xl font-bold font-serif">
                The Cashflow Creator
              </h1>
            </div>
          </div>
          <p className="text-xl text-sky-100 max-w-3xl">
            Low-Ticket First: Free lead magnet → $27-47 offer → Test purchase
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-sky-50 rounded-xl p-8 border-2 border-sky-200">
              <div className="w-12 h-12 bg-sky-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">1</div>
              <h3 className="font-bold text-lg mb-3">Free Lead Magnet</h3>
              <p className="text-slate-600 leading-relaxed">Capture attention and email with valuable content.</p>
            </div>
            <div className="bg-sky-50 rounded-xl p-8 border-2 border-sky-200">
              <div className="w-12 h-12 bg-sky-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">2</div>
              <h3 className="font-bold text-lg mb-3">Small Purchase ($27-47)</h3>
              <p className="text-slate-600 leading-relaxed">Low-ticket offer creates psychological commitment.</p>
            </div>
            <div className="bg-sky-50 rounded-xl p-8 border-2 border-sky-200">
              <div className="w-12 h-12 bg-sky-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">3</div>
              <h3 className="font-bold text-lg mb-3">Test Purchase</h3>
              <p className="text-slate-600 leading-relaxed">Warm buyers convert to $595-840 DNA test at higher rate.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-lg mb-4 text-green-800">✓ Pros</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Psychological commitment effect</li>
                <li>• Segments real buyers from tire-kickers</li>
                <li>• Some revenue upfront</li>
                <li>• Higher conversion on main product</li>
                <li>• Builds purchase history</li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-bold text-lg mb-4 text-red-800">✗ Cons</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Need to create legitimate low-ticket product</li>
                <li>• Can distract from main offer</li>
                <li>• Extra work for minimal revenue</li>
                <li>• Some people never upgrade</li>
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
              This strategy is ideal if you have{" "}
              <strong>a clear low-ticket entry product</strong> and want to
              maximize conversion rates on your main $700 offer.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Perfect When You Have:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• A legitimate low-ticket product idea</li>
                  <li>• Time to create two sales funnels</li>
                  <li>• Comfort with upselling</li>
                  <li>• Product that naturally leads to DNA test</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Challenges When:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• You have no low-ticket product</li>
                  <li>• Upselling feels uncomfortable</li>
                  <li>• You want to keep it simple</li>
                  <li>• Low-ticket product doesn't fit your brand</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-sky-500 to-sky-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Ready to See the 30-Day Action Plan?
          </h2>
          <p className="text-xl text-sky-100 mb-8">
            Daily tasks, tools, KPIs, and insights to implement the Cashflow
            Creator strategy
          </p>
          <Link
            href="/plan/cashflow/30day"
            className="inline-block bg-white text-sky-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-sky-50 transition-colors shadow-lg"
          >
            See 30-Day Strategy Breakdown →
          </Link>
        </div>
      </section>
    </div>
  );
}
