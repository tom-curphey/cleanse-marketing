import Link from 'next/link'

const week1Data = [
  { day: 1, task: "Set up consultation booking system", tool: "Calendly, Acuity", kpi: "Booking page live", time: "2-3h" },
  { day: 2, task: "Create consultation script & framework", tool: "Notion, Google Docs", kpi: "Script ready", time: "2-3h" },
  { day: 3, task: "Design consultation offer page", tool: "Landing page builder", kpi: "Page live", time: "2-3h" },
  { day: 4, task: "Set up lead capture & nurturing", tool: "Email platform", kpi: "Automation ready", time: "2h" },
  { day: 5, task: "Launch consultation offer ads", tool: "Meta Ads", kpi: "5-10 bookings", time: "1h" },
  { day: 6, task: "Conduct first consultations", tool: "Zoom, Phone", kpi: "3-5 consults", time: "3-4h" },
  { day: 7, task: "Review & optimize consultation flow", tool: "Feedback analysis", kpi: "Improve conversion", time: "1h" },
]

const week2Data = [
  { day: 8, task: "Launch social media consultation push", tool: "LinkedIn, Instagram", kpi: "5-10 bookings", time: "2h" },
  { day: 9, task: "Create urgency consultation offer", tool: "Email, Social media", kpi: "8-15 bookings", time: "1-2h" },
  { day: 10, task: "Conduct consultations & close sales", tool: "Zoom", kpi: "5-10 test sales", time: "4-5h" },
  { day: 11, task: "Follow up with warm prospects", tool: "Email, Phone", kpi: "3-5 test sales", time: "2h" },
  { day: 12, task: "Create testimonial content", tool: "Video, Social media", kpi: "Build trust", time: "2-3h" },
  { day: 13, task: "Offer limited-time consultation bonus", tool: "Email, Social media", kpi: "10-15 bookings", time: "1h" },
  { day: 14, task: "Week 2 review", tool: "Sales tracking", kpi: "15-25 total test sales", time: "1h" },
]

const week3Data = [
  { day: 15, task: "Launch referral program for consulters", tool: "Referral apps", kpi: "2-4 referral sales", time: "2h" },
  { day: 16, task: "Retarget non-converters", tool: "Email, Ads", kpi: "5-8 test sales", time: "2h" },
  { day: 17, task: "VIP consultation offer", tool: "Email segmentation", kpi: "3-5 test sales", time: "1-2h" },
  { day: 18, task: "Batch consultation day", tool: "Zoom", kpi: "5-10 test sales", time: "4-5h" },
  { day: 19, task: "Last chance consultation campaign", tool: "Email, Social media", kpi: "10-15 bookings", time: "1h" },
  { day: 20, task: "Follow up week", tool: "Email, Phone", kpi: "5-8 test sales", time: "3h" },
  { day: 21, task: "Week 3 review", tool: "Sales tracking", kpi: "35-50 total test sales", time: "1h" },
]

const week4Data = [
  { day: 22, task: "Optimize consultation script", tool: "Analytics, Feedback", kpi: "Improve close rate", time: "2h" },
  { day: 23, task: "Scale successful consultation ads", tool: "Meta Ads", kpi: "15-20 bookings", time: "1h" },
  { day: 24, task: "Final consultation sprint", tool: "Zoom", kpi: "8-12 test sales", time: "4-5h" },
  { day: 25, task: "VIP upgrade campaign", tool: "Email, Phone", kpi: "3-5 high-ticket sales", time: "2h" },
  { day: 26, task: "Month-end urgency push", tool: "Email, Social media", kpi: "10-15 bookings", time: "1h" },
  { day: 27, task: "Final consultation marathon", tool: "Zoom", kpi: "8-12 test sales", time: "4-5h" },
  { day: 28, task: "Close follow-ups", tool: "Email, Phone", kpi: "3-5 test sales", time: "2h" },
  { day: 29, task: "Month-end push", tool: "All channels", kpi: "5-8 test sales", time: "2h" },
  { day: 30, task: "30-day review & analyze consult performance", tool: "Analytics, CRM", kpi: "50-70 total sales", time: "2-3h" },
]

// Purple shades for each day (light to dark)
const purpleShades = [
  'purple-50', 'purple-100', 'purple-200', 'purple-300', 'purple-400', 'purple-500', 'purple-600',
  'purple-700', 'purple-800', 'purple-900', 'purple-950'
]

export default function StrategyC30DayPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/plan/human" className="text-purple-200 hover:text-white transition-colors">
              ← Back to Strategy C
            </Link>
          </div>
          <p className="text-purple-200 text-sm font-medium tracking-wider mb-2">30-DAY ACTION PLAN</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Connect Strategy Implementation</h1>
          <p className="text-xl text-purple-100 max-w-3xl">
            Day-by-day tasks to build a consultation-driven sales system that converts through human connection
          </p>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-purple-400">50-70</p>
              <p className="text-slate-300">Expected Sales</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-purple-400">$30K-$58K</p>
              <p className="text-slate-300">Revenue Target</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-purple-400">150-200</p>
              <p className="text-slate-300">Consultations</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-purple-400">30-40%</p>
              <p className="text-slate-300">Close Rate</p>
            </div>
          </div>
        </div>
      </section>

      {[
        { title: "Week 1: Consultation Setup", data: week1Data, color: "purple", target: "Booking system live | 10-20 consultations booked | First sales closed" },
        { title: "Week 2: Consultation Scale", data: week2Data, color: "blue", target: "15-25 test sales ($9K-$15K) | Consult flow optimized | Close rate improving" },
        { title: "Week 3: Conversion Sprint", data: week3Data, color: "amber", target: "35-50 test sales ($21K-$35K) | Referral system live | Batch consulting" },
        { title: "Week 4: Final Push", data: week4Data, color: "purple", target: "50-70 test sales ($30K-$49K) | Consult script optimized | 30-day review complete" }
      ].map((week, idx) => (
        <section key={idx} className={`py-16 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-purple-700">W{idx + 1}</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold">{week.title}</h2>
                <p className="text-slate-600">Optimizing and scaling consultation-driven sales</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {week.data.map((item) => (
                <div key={item.day} className={`rounded-lg p-5 border border-slate-200 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-mono font-bold text-white bg-purple-600 px-2 py-0.5 rounded">Day {item.day}</span>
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
              <h4 className="font-bold text-purple-800 mb-2">Week {idx + 1} Target</h4>
              <p className="text-slate-700">{week.target}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Essential Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Booking</h4>
              <p className="text-sm text-slate-600">Calendly, Acuity</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Video</h4>
              <p className="text-sm text-slate-600">Zoom, Google Meet</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">CRM</h4>
              <p className="text-sm text-slate-600">HubSpot, Notion</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Payment</h4>
              <p className="text-sm text-slate-600">Stripe, Shopify</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
