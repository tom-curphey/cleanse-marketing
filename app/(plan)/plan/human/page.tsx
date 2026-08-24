import Link from "next/link";

export default function StrategyCPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold">C</span>
            </div>
            <div>
              <p className="text-purple-200 text-sm font-medium tracking-wider">
                STRATEGY OPTION
              </p>
              <h1 className="text-4xl md:text-5xl font-bold font-serif">
                Human Connection
              </h1>
            </div>
          </div>
          <p className="text-xl text-purple-100 max-w-3xl">
            Consultations: Free lead magnet → Book consultation → Test purchase
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-purple-50 rounded-xl p-8 border-2 border-purple-200">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">1</div>
              <h3 className="font-bold text-lg mb-3">Free Lead Magnet</h3>
              <p className="text-slate-600 leading-relaxed">Attract interested prospects with valuable content.</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-8 border-2 border-purple-200">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">2</div>
              <h3 className="font-bold text-lg mb-3">Book Consultation</h3>
              <p className="text-slate-600 leading-relaxed">Interested leads book a call to discuss health goals.</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-8 border-2 border-purple-200">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mb-4 text-lg">3</div>
              <h3 className="font-bold text-lg mb-3">Test Purchase (On Call)</h3>
              <p className="text-slate-600 leading-relaxed">Human conversation builds trust and closes the sale.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-lg mb-4 text-green-800">✓ Pros</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Highest conversion rate</li>
                <li>• Build genuine relationships</li>
                <li>• Handle objections in real-time</li>
                <li>• Personalized recommendations</li>
                <li>• Humans selling humans</li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-bold text-lg mb-4 text-red-800">✗ Cons</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Not scalable (time limited)</li>
                <li>• Expensive customer acquisition</li>
                <li>• You become the bottleneck</li>
                <li>• Hard to take time off</li>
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
              High-touch, early stage, or premium positioning. Ideal when{" "}
              <strong>personal relationships drive conversions</strong>.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Perfect When You Have:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• Time for consultations</li>
                  <li>• Strong sales skills</li>
                  <li>• Premium positioning</li>
                  <li>• Small but valuable audience</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Challenges When:</h4>
                <ul className="space-y-2 text-slate-600">
                  <li>• You want to scale fast</li>
                  <li>• You dislike sales calls</li>
                  <li>• Your time is limited</li>
                  <li>• You need automated systems</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Ready to See the 30-Day Action Plan?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Daily tasks, tools, KPIs, and insights to implement the Human
            Connection strategy
          </p>
          <Link
            href="/plan/human/30day"
            className="inline-block bg-white text-purple-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-colors shadow-lg"
          >
            See 30-Day Strategy Breakdown →
          </Link>
        </div>
      </section>
    </div>
  );
}
