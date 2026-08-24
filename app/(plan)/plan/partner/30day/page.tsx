import Link from 'next/link'

const week1Data = [
  { day: 1, task: "Identify potential practitioner partners", tool: "LinkedIn, Local directories", kpi: "20-30 prospects", time: "2-3h" },
  { day: 2, task: "Research partner needs & patient base", tool: "Website analysis", kpi: "Partner profiles", time: "2-3h" },
  { day: 3, task: "Create partnership proposal deck", tool: "Canva, PowerPoint", kpi: "Proposal ready", time: "2-3h" },
  { day: 4, task: "Define revenue share structure", tool: "Spreadsheet, Legal", kpi: "Terms defined", time: "2h" },
  { day: 5, task: "Start outreach to top prospects", tool: "Email, LinkedIn", kpi: "5-10 contacts made", time: "2h" },
  { day: 6, task: "Create partner onboarding kit", tool: "Notion, PDF", kpi: "Kit ready", time: "2h" },
  { day: 7, task: "Review outreach responses", tool: "CRM, Email", kpi: "3-5 interested", time: "1h" },
]

const week2Data = [
  { day: 8, task: "Conduct partnership meetings", tool: "Zoom", kpi: "3-5 meetings", time: "2-3h" },
  { day: 9, task: "Negotiate partnership terms", tool: "Negotiation", kpi: "2-3 deals progressing", time: "2h" },
  { day: 10, task: "Create co-branded materials", tool: "Design tools", kpi: "Materials ready", time: "2-3h" },
  { day: 11, task: "Set up partner tracking system", tool: "CRM, Affiliate software", kpi: "Tracking live", time: "2h" },
  { day: 12, task: "Onboard first partners", tool: "Onboarding kit", kpi: "1-2 partners live", time: "2h" },
  { day: 13, task: "Create partner communication templates", tool: "Email templates", kpi: "Templates ready", time: "1h" },
  { day: 14, task: "Week 2 review", tool: "Sales tracking", kpi: "First partner sales", time: "1h" },
]

const week3Data = [
  { day: 15, task: "Support partner promotions", tool: "All channels", kpi: "Partner success", time: "2h" },
  { day: 16, task: "Expand outreach to new prospects", tool: "Email, LinkedIn", kpi: "5-10 new contacts", time: "2h" },
  { day: 17, task: "Create partner success stories", tool: "Case studies", kpi: "Social proof", time: "2-3h" },
  { day: 18, task: "Optimize partner offer based on feedback", tool: "Analytics", kpi: "Improve conversion", time: "1-2h" },
  { day: 19, task: "Host partner webinar/training", tool: "Zoom", kpi: "Educate partners", time: "2h" },
  { day: 20, task: "Launch partner incentive campaign", tool: "Email, Contests", kpi: "Boost activity", time: "1-2h" },
  { day: 21, task: "Week 3 review", tool: "Analytics", kpi: "3-5 active partners", time: "1h" },
]

const week4Data = [
  { day: 22, task: "Scale successful partner outreach", tool: "Email, LinkedIn", kpi: "10-15 new contacts", time: "2h" },
  { day: 23, task: "Create tiered partnership program", tool: "Program design", kpi: "Incentive structure", time: "2-3h" },
  { day: 24, task: "Onboard additional partners", tool: "Onboarding", kpi: "2-3 new partners", time: "2h" },
  { day: 25, task: "Optimize revenue share for profitability", tool: "Financial analysis", kpi: "Healthy margins", time: "2h" },
  { day: 26, task: "Create partner referral program", tool: "Referral system", kpi: "Partner referrals", time: "2h" },
  { day: 27, task: "Celebrate top partner publicly", tool: "Social media", kpi: "Motivate partners", time: "1h" },
  { day: 28, task: "Plan partnership expansion strategy", tool: "Strategy doc", kpi: "90-day plan", time: "2-3h" },
  { day: 29, task: "Document partnership best practices", tool: "Notion", kpi: "Playbook ready", time: "2h" },
  { day: 30, task: "30-day partnership review", tool: "Analytics", kpi: "5-8 partners, 20-40 sales", time: "2-3h" },
]

// Teal shades for each day (light to dark)
const tealShades = [
  'teal-50', 'teal-100', 'teal-200', 'teal-300', 'teal-400', 'teal-500', 'teal-600',
  'teal-700', 'teal-800', 'teal-900', 'teal-950'
]

export default function StrategyE30DayPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-teal-600 to-emerald-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/plan/partner" className="text-teal-200 hover:text-white transition-colors">
              ← Back to Strategy E
            </Link>
          </div>
          <p className="text-teal-200 text-sm font-medium tracking-wider mb-2">30-DAY ACTION PLAN</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Partnership Play Implementation</h1>
          <p className="text-xl text-teal-100 max-w-3xl">
            Day-by-day tasks to build a practitioner partnership network that drives qualified referrals
          </p>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-teal-400">5-8</p>
              <p className="text-slate-300">Active Partners</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-teal-400">20-40</p>
              <p className="text-slate-300">Expected Sales</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-teal-400">$12K-$33K</p>
              <p className="text-slate-300">Revenue Target</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-teal-400">15-25%</p>
              <p className="text-slate-300">Partner Margin</p>
            </div>
          </div>
        </div>
      </section>

      {[
        { title: "Week 1: Partner Discovery", data: week1Data, color: "teal", target: "Prospects identified | Proposal created | Outreach started" },
        { title: "Week 2: First Partnerships", data: week2Data, color: "blue", target: "1-2 partners live | First sales generated | System optimized" },
        { title: "Week 3: Partner Scaling", data: week3Data, color: "amber", target: "3-5 active partners | Regular referrals | Partner success" },
        { title: "Week 4: Network Expansion", data: week4Data, color: "teal", target: "5-8 partners | 20-40 sales | Expansion strategy ready" }
      ].map((week, idx) => (
        <section key={idx} className={`py-16 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-teal-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-teal-700">W{idx + 1}</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold">{week.title}</h2>
                <p className="text-slate-600">Building and scaling partner network</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {week.data.map((item) => (
                <div key={item.day} className={`rounded-lg p-5 border border-slate-200 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-mono font-bold text-white bg-teal-600 px-2 py-0.5 rounded">Day {item.day}</span>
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

            <div className="mt-8 p-6 bg-teal-50 rounded-xl border-2 border-teal-200">
              <h4 className="font-bold text-teal-800 mb-2">Week {idx + 1} Target</h4>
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
              <h4 className="font-bold mb-2">CRM</h4>
              <p className="text-sm text-slate-600">HubSpot, Notion</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Affiliate</h4>
              <p className="text-sm text-slate-600">ShareASale, Impact</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Communication</h4>
              <p className="text-sm text-slate-600">Zoom, Email</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Legal</h4>
              <p className="text-sm text-slate-600">Partnership agreements</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
