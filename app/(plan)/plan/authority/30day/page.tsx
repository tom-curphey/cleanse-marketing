import Link from 'next/link'

const week1Data = [
  { day: 1, task: "Define content pillars & topics", tool: "Notion, Trello", kpi: "30 topics defined", time: "2-3h" },
  { day: 2, task: "Set up content calendar", tool: "Content calendar tools", kpi: "90-day calendar ready", time: "2-3h" },
  { day: 3, task: "Optimize LinkedIn profile", tool: "LinkedIn", kpi: "Profile optimized", time: "1-2h" },
  { day: 4, task: "Write first LinkedIn article", tool: "LinkedIn", kpi: "1 long-form post", time: "2-3h" },
  { day: 5, task: "Create YouTube channel setup", tool: "YouTube Studio", kpi: "Channel branded", time: "2h" },
  { day: 6, task: "Record first educational video", tool: "Recording tools", kpi: "1 video uploaded", time: "3-4h" },
  { day: 7, task: "Launch social media presence", tool: "LinkedIn, Instagram", kpi: "Consistent posting", time: "1-2h" },
]

const week2Data = [
  { day: 8, task: "Pitch podcast guest appearances", tool: "Email, Podcast platforms", kpi: "5 pitches sent", time: "2h" },
  { day: 9, task: "Write comprehensive blog post", tool: "Blog platform", kpi: "1 SEO article", time: "3-4h" },
  { day: 10, task: "Create lead magnet from content", tool: "Canva, PDF tools", kpi: "Lead magnet ready", time: "2-3h" },
  { day: 11, task: "Engage in relevant communities", tool: "LinkedIn groups, Forums", kpi: "Build presence", time: "1h" },
  { day: 12, task: "Record second educational video", tool: "YouTube", kpi: "2nd video uploaded", time: "2-3h" },
  { day: 13, task: "Share insights across platforms", tool: "All social platforms", kpi: "Consistent visibility", time: "1-2h" },
  { day: 14, task: "Week 2 review", tool: "Analytics", kpi: "Audience growing", time: "1h" },
]

const week3Data = [
  { day: 15, task: "Respond to engagement & comments", tool: "Social platforms", kpi: "Build relationships", time: "1h" },
  { day: 16, task: "Create case study content", tool: "Blog, LinkedIn", kpi: "Authority building", time: "3h" },
  { day: 17, task: "Pitch more podcasts/guest posts", tool: "Email outreach", kpi: "5-10 pitches", time: "2h" },
  { day: 18, task: "Record Q&A or educational content", tool: "Video platforms", kpi: "Build trust", time: "2-3h" },
  { day: 19, task: "Soft pitch in content", tool: "Content platforms", kpi: "2-5 inquiries", time: "2h" },
  { day: 20, task: "Engage with influencers in space", tool: "Social media", kpi: "Network building", time: "1h" },
  { day: 21, task: "Week 3 review", tool: "Analytics", kpi: "First organic sales", time: "1h" },
]

const week4Data = [
  { day: 22, task: "Create comprehensive guide", tool: "Blog, PDF", kpi: "Authority asset", time: "3-4h" },
  { day: 23, task: "Go live or host webinar", tool: "Instagram Live, Zoom", kpi: "Real-time engagement", time: "2h" },
  { day: 24, task: "Share client success stories", tool: "Case studies", kpi: "Social proof", time: "2-3h" },
  { day: 25, task: "Collaborate with complementary experts", tool: "Joint content", kpi: "Audience expansion", time: "2h" },
  { day: 26, task: "Write viral-worthy insight", tool: "LinkedIn, Blog", kpi: "Potential virality", time: "2-3h" },
  { day: 27, task: "Batch content creation", tool: "Recording, Writing", kpi: "Content buffer filled", time: "3-4h" },
  { day: 28, task: "Engage with all commenters/messages", tool: "Social platforms", kpi: "Deepen relationships", time: "1h" },
  { day: 29, task: "Review 30-day content performance", tool: "Analytics", kpi: "Top performers identified", time: "2h" },
  { day: 30, task: "Plan next 90-day content strategy", tool: "Content calendar", kpi: "Strategy defined", time: "2-3h" },
]

// Gray/slate shades for each day (light to dark)
const grayShades = [
  'slate-50', 'slate-100', 'slate-200', 'slate-300', 'slate-400', 'slate-500', 'slate-600',
  'slate-700', 'slate-800', 'slate-900', 'slate-950'
]

export default function StrategyD30DayPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-700 to-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/plan/authority" className="text-gray-300 hover:text-white transition-colors">
              ← Back to Strategy D
            </Link>
          </div>
          <p className="text-gray-300 text-sm font-medium tracking-wider mb-2">30-DAY ACTION PLAN</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Authority Builder Implementation</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Day-by-day tasks to build content-driven authority that attracts organic traffic and pre-sold prospects
          </p>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-gray-300">10-25</p>
              <p className="text-slate-300">Expected Sales</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-gray-300">$6K-$21K</p>
              <p className="text-slate-300">Revenue Target</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-gray-300">2000-5000</p>
              <p className="text-slate-300">Content Views</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-gray-300">500-1000</p>
              <p className="text-slate-300">New Followers</p>
            </div>
          </div>
        </div>
      </section>

      {[
        { title: "Week 1: Content Foundation", data: week1Data, color: "blue", target: "Content pillars defined | Calendar set | First content pieces live" },
        { title: "Week 2: Content Production", data: week2Data, color: "amber", target: "Consistent posting | Audience growing | Lead magnet created" },
        { title: "Week 3: Authority Building", data: week3Data, color: "purple", target: "First organic inquiries | Network expanding | Trust established" },
        { title: "Week 4: Scale & Optimize", data: week4Data, color: "blue", target: "10-25 sales | Authority assets built | 90-day strategy ready" }
      ].map((week, idx) => (
        <section key={idx} className={`py-16 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-700">W{idx + 1}</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold">{week.title}</h2>
                <p className="text-slate-600">Building content assets and audience</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {week.data.map((item) => (
                <div key={item.day} className={`rounded-lg p-5 border border-slate-200 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-mono font-bold text-white bg-slate-700 px-2 py-0.5 rounded">Day {item.day}</span>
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

            <div className="mt-8 p-6 bg-slate-50 rounded-xl border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-2">Week {idx + 1} Target</h4>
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
              <h4 className="font-bold mb-2">Content Calendar</h4>
              <p className="text-sm text-slate-600">Notion, Trello, Asana</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Video</h4>
              <p className="text-sm text-slate-600">YouTube Studio, Loom</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="font-bold mb-2">Writing</h4>
              <p className="text-sm text-slate-600">LinkedIn, Medium</p>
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
