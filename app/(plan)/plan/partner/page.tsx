import Link from "next/link";

export default function StrategyEPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold">E</span>
            </div>
            <div>
              <p className="text-emerald-200 text-sm font-medium tracking-wider">
                STRATEGY OPTION
              </p>
              <h1 className="text-4xl md:text-5xl font-bold font-serif">
                The Partnership Play
              </h1>
            </div>
          </div>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Borrow Trust: Partner with trusted practitioners → They recommend →
            Their patients buy
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-emerald-50 rounded-xl p-8 border-2 border-emerald-200">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">1</div>
              <h3 className="font-bold text-lg mb-3">Find Partners</h3>
              <p className="text-slate-600 leading-relaxed">Identify practitioners with trusted patient relationships.</p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-8 border-2 border-emerald-200">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">2</div>
              <h3 className="font-bold text-lg mb-3">Build Relationship</h3>
              <p className="text-slate-600 leading-relaxed">Create partnership agreements with revenue sharing.</p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-8 border-2 border-emerald-200">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">3</div>
              <h3 className="font-bold text-lg mb-3">Patients Buy</h3>
              <p className="text-slate-600 leading-relaxed">Practitioner recommends tests → patients purchase.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-lg mb-4 text-green-800">✓ Pros</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Instant credibility transfer</li>
                <li>• Pre-qualified leads</li>
                <li>• Higher conversion rates</li>
                <li>• Ongoing referral stream</li>
                <li>• Borrow existing trust</li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-bold text-lg mb-4 text-red-800">✗ Cons</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Need to find/build relationships</li>
                <li>• Revenue share or margin impact</li>
                <li>• Limited by partner capacity</li>
                <li>• Partnership maintenance required</li>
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
              Fast scaling if you have existing practitioner relationships.
              Ideal when{" "}
              <strong>you want to leverage existing trust networks</strong>.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Perfect When You Have:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• Existing practitioner relationships</li>
                  <li>• Strong partner offer</li>
                  <li>• Revenue share flexibility</li>
                  <li>• Partnership building skills</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Challenges When:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• You have no network</li>
                  <li>• Margins are too tight</li>
                  <li>• You dislike relationship building</li>
                  <li>• You need complete control</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Ready to See the 30-Day Action Plan?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Daily tasks, tools, KPIs, and insights to implement the Partnership
            Play strategy
          </p>
          <Link
            href="/plan/partner/30day"
            className="inline-block bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg"
          >
            See 30-Day Strategy Breakdown →
          </Link>
        </div>
      </section>
    </div>
  );
}
