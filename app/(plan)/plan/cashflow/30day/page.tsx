import Link from 'next/link'

const week1Data = [
  { day: 1, task: "Create low-ticket product", tool: "Google Docs, Notion", kpi: "Product defined", time: "3-4h" },
  { day: 2, task: "Build low-ticket funnel", tool: "Shopify, Landing page builder", kpi: "Funnel live", time: "3-4h" },
  { day: 3, task: "Set up upsell sequence", tool: "Email platform", kpi: "3-5 email upsell sequence", time: "2-3h" },
  { day: 4, task: "Create ad creatives for low-ticket", tool: "Canva", kpi: "5-7 ad variations", time: "2-3h" },
  { day: 5, task: "Launch low-ticket ads", tool: "Meta Ads", kpi: "20-40 low-ticket sales", time: "1h" },
  { day: 6, task: "Test upsell in purchase flow", tool: "Shopify, Checkout apps", kpi: "Upsell installed", time: "2h" },
  { day: 7, task: "Review first week metrics", tool: "Analytics, Shopify", kpi: "Analyze conversion rates", time: "1h" },
]

const week2Data = [
  { day: 8, task: "Optimize low-ticket funnel", tool: "A/B testing tools", kpi: "Improve conversion 20%", time: "2-3h" },
  { day: 9, task: "Launch upsell email sequence", tool: "Email platform", kpi: "5-10% upgrade rate", time: "1h" },
  { day: 10, task: "Create bundle offer (low-ticket + test)", tool: "Shopify bundles", kpi: "Bundle live", time: "2h" },
  { day: 11, task: "Retarget low-ticket buyers", tool: "Meta Ads, Email", kpi: "3-5 test sales", time: "2h" },
  { day: 12, task: "Create case study from low-ticket buyer", tool: "Blog, Social media", kpi: "1-2 test sales", time: "2-3h" },
  { day: 13, task: "Offer limited-time upgrade discount", tool: "Email, Shopify", kpi: "5-10 test sales", time: "1-2h" },
  { day: 14, task: "Week 2 review", tool: "Analytics dashboard", kpi: "10-20 total test sales", time: "1-2h" },
]

const week3Data = [
  { day: 15, task: "Launch testimonial campaign", tool: "Email, Social media", kpi: "3-6 test sales", time: "2h" },
  { day: 16, task: "Create comparison content", tool: "Blog, Video", kpi: "Build authority", time: "3h" },
  { day: 17, task: "Offer payment plan to low-ticket buyers", tool: "Shopify Payments", kpi: "4-8 test sales", time: "1-2h" },
  { day: 18, task: "VIP upgrade offer for best customers", tool: "Email segmentation", kpi: "2-4 test sales", time: "1-2h" },
  { day: 19, task: "Create urgency campaign", tool: "Email, Social media", kpi: "5-10 test sales", time: "2h" },
  { day: 20, task: "Cross-sell additional tests", tool: "Email, Shopify", kpi: "2-4 additional sales", time: "1h" },
  { day: 21, task: "Week 3 review", tool: "Analytics, CRM", kpi: "20-35 total test sales", time: "1-2h" },
]

const week4Data = [
  { day: 22, task: "Launch referral program for low-ticket buyers", tool: "Referral apps", kpi: "2-4 referral sales", time: "2h" },
  { day: 23, task: "Retarget non-upgraders", tool: "Meta Ads, Email", kpi: "3-6 test sales", time: "2h" },
  { day: 24, task: "Last chance upgrade campaign", tool: "Email, Social media", kpi: "5-10 test sales", time: "1h" },
  { day: 25, task: "Create success story content", tool: "Video, Blog", kpi: "Build trust", time: "3h" },
  { day: 26, task: "Offer exclusive bundle to low-ticket buyers", tool: "Email, Shopify", kpi: "3-6 test sales", time: "2h" },
  { day: 27, task: "Analyze customer lifetime value", tool: "Analytics, CRM", kpi: "CLV insights", time: "2h" },
  { day: 28, task: "Plan next 30-day optimization", tool: "Notion, Analytics", kpi: "Strategy defined", time: "2h" },
  { day: 29, task: "Month-end urgency push", tool: "Email, Social media", kpi: "5-8 test sales", time: "1h" },
  { day: 30, task: "30-day review & document learnings", tool: "Analytics, Notion", kpi: "30-50 total sales", time: "2-3h" },
]

// Sky shades for each day (light to dark)
const skyShades = [
  'sky-50', 'sky-100', 'sky-200', 'sky-300', 'sky-400', 'sky-500', 'sky-600',
  'sky-700', 'sky-800', 'sky-900', 'sky-950'
]

export default function StrategyB30DayPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-500 to-sky-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/plan/cashflow" className="text-sky-200 hover:text-white transition-colors">
              ← Back to Strategy B
            </Link>
          </div>
          <p className="text-sky-200 text-sm font-medium tracking-wider mb-2">30-DAY ACTION PLAN</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Cashflow Creator Implementation</h1>
          <p className="text-xl text-amber-100 max-w-3xl">
            Day-by-day tasks to build a low-ticket funnel that converts small buyers into $700 test purchases
          </p>
        </div>
      </section>

      {/* KPI Summary */}
      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-sky-400">30-50</p>
              <p className="text-slate-300">Expected Test Sales</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-sky-400">$18K-$42K</p>
              <p className="text-slate-300">Test Revenue Target</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-sky-400">200-400</p>
              <p className="text-slate-300">Low-Ticket Sales</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-sky-400">15-25%</p>
              <p className="text-slate-300">Upgrade Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Week 1 */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-amber-700">W1</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Week 1: Low-Ticket Funnel Setup</h2>
              <p className="text-slate-600">Create and launch the wallet opener</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {week1Data.map((item) => (
              <div key={item.day} className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-mono font-bold text-white bg-sky-600 px-2 py-0.5 rounded">Day {item.day}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.task}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Tool: {item.tool}</span>
                </div>
                <p className="text-sm text-slate-600">KPI: {item.kpi}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-amber-50 rounded-xl border-2 border-amber-200">
            <h4 className="font-bold text-amber-800 mb-2">Week 1 Target</h4>
            <p className="text-slate-700">100-200 low-ticket sales | Funnel converting | First test upgrades</p>
          </div>
        </div>
      </section>

      {/* Week 2 */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-blue-700">W2</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Week 2: Optimization & Upsells</h2>
              <p className="text-slate-600">Improve funnel and start converting to main offer</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {week2Data.map((item) => (
              <div key={item.day} className="bg-white rounded-lg p-5 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-mono font-bold text-white bg-sky-600 px-2 py-0.5 rounded">Day {item.day}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.task}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Tool: {item.tool}</span>
                </div>
                <p className="text-sm text-slate-600">KPI: {item.kpi}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
            <h4 className="font-bold text-blue-800 mb-2">Week 2 Target</h4>
            <p className="text-slate-700">10-20 test sales ($6K-$14K) | 5-10% upgrade rate | Funnel optimized</p>
          </div>
        </div>
      </section>

      {/* Week 3 */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-amber-700">W3</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Week 3: Conversion Sprint</h2>
              <p className="text-slate-600">Aggressive upselling and special offers</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {week3Data.map((item) => (
              <div key={item.day} className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-mono font-bold text-white bg-sky-600 px-2 py-0.5 rounded">Day {item.day}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.task}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Tool: {item.tool}</span>
                </div>
                <p className="text-sm text-slate-600">KPI: {item.kpi}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-amber-50 rounded-xl border-2 border-amber-200">
            <h4 className="font-bold text-amber-800 mb-2">Week 3 Target</h4>
            <p className="text-slate-700">20-35 test sales ($12K-$24K) | Bundle offers live | Upgrade rate improving</p>
          </div>
        </div>
      </section>

      {/* Week 4 */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-purple-700">W4</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Week 4: Scale & Analyze</h2>
              <p className="text-slate-600">Maximize revenue and prepare for next phase</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {week4Data.map((item) => (
              <div key={item.day} className="bg-white rounded-lg p-5 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-mono font-bold text-white bg-sky-600 px-2 py-0.5 rounded">Day {item.day}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.task}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Tool: {item.tool}</span>
                </div>
                <p className="text-sm text-slate-600">KPI: {item.kpi}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-purple-50 rounded-xl border-2 border-purple-200">
            <h4 className="font-bold text-purple-800 mb-2">Week 4 Target</h4>
            <p className="text-slate-700">30-50 test sales ($18K-$35K) | CLV analyzed | 30-day review complete</p>
          </div>
        </div>
      </section>

      {/* Tools Summary */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Essential Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">E-commerce</h4>
              <p className="text-sm text-slate-600">Shopify, WooCommerce</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Upsell Apps</h4>
              <p className="text-sm text-slate-600">ReConvert, Bold Upsell</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Email</h4>
              <p className="text-sm text-slate-600">Klaviyo, Mailchimp</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Design</h4>
              <p className="text-sm text-slate-600">Canva, Figma</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
