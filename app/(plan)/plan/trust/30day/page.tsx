import Link from 'next/link'

const week1Data = [
  {
    day: 1,
    title: "Landing Page Foundation",
    details: [
      "Choose tool: Carrd.co (free), Systeme.io (free tier), or WordPress",
      "Write headline: \"Discover What Your DNA Reveals About Your Health\"",
      "Write subheadline: \"Free guide: 5 genetic markers that impact your energy, mood, and longevity\"",
      "Add email capture field (name + email)",
      "Add: \"Your privacy is protected. No spam, ever.\""
    ],
    tools: "Carrd.co (free), Systeme.io (free)",
    time: "3-4 hours",
    kpi: "Landing page live & capturing emails"
  },
  {
    day: 2,
    title: "Create Lead Magnet",
    details: [
      "Write the guide (2,000-3,000 words):",
      "  - MTHFR gene (methylation, B vitamins)",
      "  - Detoxification genes",
      "  - Inflammation markers",
      "  - Nutrient absorption",
      "  - How epigenetics works (lifestyle affects gene expression)",
      "Format: Clean PDF with Cleanse branding",
      "Upload to: Google Drive, Dropbox, or your landing page tool"
    ],
    tools: "Google Docs, Canva (free)",
    time: "4-5 hours",
    kpi: "Lead magnet PDF ready"
  },
  {
    day: 3,
    title: "Email Setup & Automation",
    details: [
      "Create account: MailerLite, ConvertKit, or Systeme.io (all have free tiers)",
      "Create welcome email:",
      "  Subject: \"Your DNA Health Guide is inside\"",
      "  Deliver the PDF",
      "  Add: \"This is just the beginning. In a few days, I'll share how to get YOUR specific genetic profile...\"",
      "Set up automated delivery",
      "Test the full flow (sign up yourself, confirm email arrives)"
    ],
    tools: "MailerLite (free up to 1,000), ConvertKit (free up to 300)",
    time: "2-3 hours",
    kpi: "Welcome automation live"
  },
  {
    day: 4,
    title: "Ad Account Setup",
    details: [
      "Meta Business Suite: business.facebook.com",
      "  - Verify business domain",
      "  - Install Facebook Pixel on landing page",
      "  - Set up Custom Conversions (lead event)",
      "Choose targeting:",
      "  - Location: Australia (specific cities or nationwide)",
      "  - Age: 30-65",
      "  - Interests: Health & wellness, nutrition, yoga, meditation, organic food, supplements"
    ],
    tools: "Meta Business Suite (free)",
    time: "2-3 hours",
    kpi: "Pixel installed & tracking"
  },
  {
    day: 5,
    title: "Create Ad Creative",
    details: [
      "Ad image: Canva template",
      "  - Headline: \"What Does Your DNA Say About Your Health?\"",
      "  - Image: Person looking healthy/vibrant, or abstract DNA visual",
      "  - \"Free Guide\" badge",
      "Ad copy (Primary Text):",
      "  \"Discover the 5 genetic markers that silently impact your energy, mood, and longevity.",
      "  Most people don't know their body's unique needs. We've created a free guide that explains it all.",
      "  📥 Get your free DNA Health Insights Guide\"",
      "Headline: \"Free DNA Health Guide\"",
      "Call-to-action: \"Learn More\""
    ],
    tools: "Canva Free",
    time: "2-3 hours",
    kpi: "3-5 ad variations ready"
  },
  {
    day: 6,
    title: "Launch Ads (Day 1 of Traffic)",
    details: [
      "Campaign: Lead Generation",
      "Budget: $30-50/day to start",
      "Set: 3-4 ad sets with different interest combinations",
      "  - Ad Set 1: Yoga + meditation + wellness",
      "  - Ad Set 2: Nutrition + organic food",
      "  - Ad Set 3: Supplements + biohacking",
      "Launch and check hourly for first few hours"
    ],
    tools: "Meta Ads Manager",
    time: "1 hour launch + monitoring",
    kpi: "5-15 leads (Day 1)"
  },
  {
    day: 7,
    title: "Review & Optimize",
    details: [
      "Check metrics: Cost per lead, click-through rate",
      "Kill: Ad sets with CPL > $8",
      "Scale: Ad sets with CPL < $5 (increase budget 20-30%)",
      "Document: What's working, what isn't"
    ],
    tools: "Meta Ads Manager, Analytics",
    time: "1-2 hours",
    kpi: "10-20 leads (Day 2)"
  }
]

const week2Data = [
  {
    day: 8,
    title: "Welcome Sequence (Email 2)",
    details: [
      "Send: 24-48 hours after they signed up",
      "Subject: \"One gene that affects 40% of people...\"",
      "Content: MTHFR deep dive, why it matters for health",
      "Soft CTA: \"Want to know if YOU have this variant? We'll cover that soon...\""
    ],
    tools: "Email platform",
    time: "1-2 hours",
    kpi: "5-10 new leads from ongoing ads"
  },
  {
    day: 9,
    title: "Content Marketing",
    details: [
      "Write blog post or LinkedIn article: \"5 Signs Your Body Is Asking for Genetic Testing\"",
      "Share: LinkedIn, Facebook, any relevant groups",
      "Link to landing page in bio/content"
    ],
    tools: "LinkedIn Articles (free), Medium (free)",
    time: "2-3 hours",
    kpi: "5-10 organic leads + ongoing ad leads"
  },
  {
    day: 10,
    title: "Social Proof Email (Email 3)",
    details: [
      "Send: Day 4 of sequence",
      "Subject: \"What Sarah discovered about her genetics...\"",
      "Content: Case study of a customer (real or hypothetical if you don't have one yet)",
      "Benefits: Energy, digestion clarity, etc."
    ],
    tools: "Email platform",
    time: "1-2 hours",
    kpi: "5-10 new leads from ads"
  },
  {
    day: 11,
    title: "Trust-Building Content",
    details: [
      "Create: Short video or post about \"How we protect your genetic data\"",
      "Topics: Data encryption, samples destroyed after testing, no third-party sharing",
      "Share across social channels",
      "Add: FAQ section to landing page"
    ],
    tools: "Loom Free (video), Canva (graphics)",
    time: "2 hours",
    kpi: "5-15 leads from ads + organic"
  },
  {
    day: 12,
    title: "SMS/Text Setup",
    details: [
      "Choose: SMSBump, Klaviyo SMS, or many email tools include SMS",
      "Add phone capture to landing page (optional field)",
      "Create SMS welcome: \"Thanks for grabbing our DNA guide! Have questions about genetic testing? Reply anytime. - Cleanse team\""
    ],
    tools: "SMSBump (free tier), Klaviyo SMS",
    time: "2 hours",
    kpi: "SMS automation live"
  },
  {
    day: 13,
    title: "Urgency Email + First Consultation Offer",
    details: [
      "Send: Email 4-5 in sequence",
      "Subject: \"Quick question about your health goals...\"",
      "Content: Ask if they'd like a free 15-min call to discuss if testing is right for them",
      "Link to: Calendly or simple booking form"
    ],
    tools: "Calendly Free, Email platform",
    time: "1-2 hours",
    kpi: "5-15 new leads + first consult bookings"
  },
  {
    day: 14,
    title: "Weekly Review",
    details: [
      "Total expected leads: 50-100",
      "Total consultations: 5-15 booked",
      "Review: What worked, what didn't",
      "Plan: Week 3 focus (more aggressive consultation bookings)"
    ],
    tools: "Analytics dashboard, Google Sheets",
    time: "1-2 hours",
    kpi: "Week 2 complete, ready for Week 3"
  }
]

const week3Data = [
  {
    day: 15,
    title: "Limited-Time Offer Setup",
    details: [
      "Create urgency offer: \"Book your consultation this week, get $150 off your test\"",
      "Update landing page: Add offer banner above the fold",
      "Email to list: Subject: \"Special offer for our DNA guide readers...\""
    ],
    tools: "Canva Free (banner graphic)",
    time: "2-3 hours",
    kpi: "3-5 consultations booked"
  },
  {
    day: 16,
    title: "Phone/Text Follow-up Script",
    details: [
      "Create follow-up scripts for people who booked consultations:",
      "  \"Hi [Name], thanks for booking! Quick question - what's your #1 health concern right now?\"",
      "Set reminder: Call 1 hour before each consult",
      "Personalize: Use their name, reference their specific concern"
    ],
    tools: "Google Keep or Notes (free)",
    time: "1-2 hours",
    kpi: "2-4 consultations, 1-2 tests sold"
  },
  {
    day: 17,
    title: "Objection Handling Content",
    details: [
      "Create: PDF or blog post \"Common Concerns About Genetic Testing (And Why They're Myths)\"",
      "Cover: Cost, privacy, \"what if I find bad news?\", insurance questions",
      "Share: With your email list + social media",
      "Use: Google Docs → Publish as web page (free hosting)"
    ],
    tools: "Google Docs (free hosting)",
    time: "2-3 hours",
    kpi: "2-4 consultations booked"
  },
  {
    day: 18,
    title: "\"24 Hours Left\" Campaign",
    details: [
      "Urgency push: Email + social post \"Offer ends midnight tomorrow\"",
      "Retargeting ad:",
      "  - Meta Ads → Create custom audience of website visitors",
      "  - Budget: $10-20/day",
      "  - Show: Offer banner + \"Free guide\" reminder"
    ],
    tools: "Meta Ads Manager",
    time: "1-2 hours",
    kpi: "4-8 consultations, 2-3 tests sold"
  },
  {
    day: 19,
    title: "Testimonial/Case Study Push",
    details: [
      "If you have customers: Reach out for 30-second video testimonial",
      "If not yet: Create \"hypothetical case study\" based on typical results",
      "  \"Meet Sarah: 42, tired for years, discovered MTHFR variant...\"",
      "Share: Everywhere - email footer, social, landing page"
    ],
    tools: "Canva (testimonial graphics)",
    time: "2-3 hours",
    kpi: "3-5 consultations, 1-2 tests sold"
  },
  {
    day: 20,
    title: "Personal Outreach",
    details: [
      "Review: Your email list of people who didn't book yet",
      "Send personal emails (5-10 per day):",
      "  \"Hey [Name], noticed you grabbed our DNA guide but haven't chatted yet.",
      "   Everything make sense in the guide? Anything I can clarify?\"",
      "Use: Your regular email, not bulk (feels more personal)"
    ],
    tools: "Gmail/Outlook",
    time: "1-2 hours",
    kpi: "2-4 consultations, 1-3 tests sold"
  },
  {
    day: 21,
    title: "Week 3 Review + Week 4 Planning",
    details: [
      "Week 3 totals: 10-15 consultations, 5-8 tests sold",
      "Review: What converted best? (Phone vs email, urgency vs value)",
      "Identify: Your \"winners\" - double down on these next week",
      "Plan: Referral program setup"
    ],
    tools: "Analytics, Google Sheets",
    time: "1-2 hours",
    kpi: "Week 3 complete, Week 4 planned"
  }
]

const week4Data = [
  {
    day: 22,
    title: "Testimonial Requests",
    details: [
      "Email everyone who bought a test:",
      "  \"Quick favor - once you get your results, would you share your experience?",
      "   A 2-minute video or even 3 sentences would help others discover this.\"",
      "Incentive: Offer $50 credit for future tests or referral discount"
    ],
    tools: "Email automation",
    time: "1 hour",
    kpi: "1-2 tests sold, 2-3 testimonials secured"
  },
  {
    day: 23,
    title: "Launch Referral Program",
    details: [
      "Simple structure: \"Refer a friend, you both get $100 off\"",
      "Create shareable link: Most email tools have this",
      "Email your list: \"Know someone who'd benefit from genetic testing?\"",
      "Tools: Systeme.io and ConvertKit both have built-in referral tracking"
    ],
    tools: "Systeme.io, ConvertKit (built-in referral)",
    time: "2-3 hours",
    kpi: "1-2 tests sold, 3-5 referral leads"
  },
  {
    day: 24,
    title: "Retargeting Campaign Warm-Up",
    details: [
      "Create: \"Still thinking about it?\" email for people who didn't convert",
      "Content: \"You grabbed our guide but haven't booked your consultation yet. Is there something holding you back? Reply and let me know.\"",
      "Meta retargeting ad: Still running from Week 3"
    ],
    tools: "Email platform, Meta Ads",
    time: "1-2 hours",
    kpi: "2-4 consultations, 1-2 tests sold"
  },
  {
    day: 25,
    title: "Scale Your Winning Ad Set",
    details: [
      "From Week 1-3: Find the ad set with lowest cost per lead",
      "Action: Increase budget by 50%",
      "Create variation: Same targeting, new image/copy",
      "Test: Against original to see if performance holds"
    ],
    tools: "Meta Ads Manager",
    time: "1 hour",
    kpi: "2-3 tests sold, 5-10 new leads"
  },
  {
    day: 26,
    title: "Case Study Content",
    details: [
      "Create: \"How [Customer Name] Discovered the Root Cause of Their [Health Issue]\"",
      "Format: Blog post or long-form social media post",
      "Include: Before/after (symptoms), what they found, how they fixed it",
      "Platform: Google Docs, Medium, or LinkedIn Articles (all free)"
    ],
    tools: "Medium, LinkedIn Articles (free)",
    time: "2-3 hours",
    kpi: "2-4 consultations, 1-2 tests sold"
  },
  {
    day: 27,
    title: "Email Sequence Optimization",
    details: [
      "Review your email stats: Which emails had highest open/click rates?",
      "A/B test: Take your best-performing email, create 2 new subject lines",
      "Send to new subscribers: See which performs better",
      "Tool: MailerLite/ConvertKit have built-in A/B testing"
    ],
    tools: "MailerLite, ConvertKit (A/B testing)",
    time: "1-2 hours",
    kpi: "2-4 consultations, 1-2 tests sold"
  },
  {
    day: 28,
    title: "SMS Broadcast to Warm List",
    details: [
      "Segment: People who opened emails but didn't book",
      "Send: \"Last call for this month's consultation slots. 3 spots left.\"",
      "Tool: SMSBump (free tier) or Klaviyo SMS",
      "Timing: Send during business hours for best response"
    ],
    tools: "SMSBump (free tier)",
    time: "30 minutes",
    kpi: "1-3 consultations, 1-2 tests sold"
  },
  {
    day: 29,
    title: "30-Day Review & Planning",
    details: [
      "Total results: 25-40 consultations, 10-15 tests sold, $7,000-$10,500 revenue",
      "Calculate metrics:",
      "  - Cost per lead",
      "  - Cost per consultation",
      "  - Cost per sale",
      "  - Email open rates",
      "  - Best/worst performing channels",
      "Document: What worked, what didn't, what to scale"
    ],
    tools: "Google Sheets (free tracking)",
    time: "2-3 hours",
    kpi: "Complete 30-day analysis"
  },
  {
    day: 30,
    title: "Celebrate + Communicate",
    details: [
      "Thank everyone: Email your list, social media followers",
      "Share: \"This month we helped X people discover their genetic health blueprint\"",
      "Tease: \"Next month we're focusing on [new angle]\"",
      "Plan: Next 30-day sprint based on what you learned",
      "Celebrate: You just completed your first marketing sprint!"
    ],
    tools: "Email platform, Social media",
    time: "1-2 hours",
    kpi: "30-day sprint complete!"
  }
]

const freeTools = [
  { category: "Landing Page", tool: "Carrd.co", what: "Simple landing pages" },
  { category: "", tool: "Systeme.io", what: "Funnels + email + automation" },
  { category: "Email", tool: "MailerLite", what: "Up to 1,000 subscribers free" },
  { category: "", tool: "ConvertKit", what: "Up to 300 subscribers free" },
  { category: "Ad Management", tool: "Meta Business Suite", what: "Facebook/Instagram ads" },
  { category: "Design", tool: "Canva Free", what: "Ad creative, PDFs, graphics" },
  { category: "Video", tool: "Loom Free", what: "Screen recordings, testimonials" },
  { category: "Hosting", tool: "Google Drive", what: "PDF storage/hosting" },
  { category: "Analytics", tool: "Meta Pixel Manager", what: "Track conversions" },
  { category: "Calendar", tool: "Calendly Free", what: "Consultation booking" },
  { category: "CRM", tool: "Google Sheets", what: "Track leads/sales manually" },
  { category: "Survey", tool: "Google Forms", what: "Post-purchase feedback" },
]

// Blue shades for each day (light to dark)
const blueShades = [
  'blue-50', 'blue-100', 'blue-200', 'blue-300', 'blue-400', 'blue-500', 'blue-600',
  'blue-700', 'blue-800', 'blue-900', 'blue-950'
]

export default function StrategyA30DayPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/plan/trust" className="text-blue-200 hover:text-white transition-colors">
              ← Back to Strategy A
            </Link>
          </div>
          <p className="text-blue-200 text-sm font-medium tracking-wider mb-2">30-DAY ACTION PLAN</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Trust Ladder Implementation</h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Day-by-day tasks with free tools, step-by-step instructions, and realistic timelines
          </p>
        </div>
      </section>

      {/* KPI Summary */}
      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-blue-400">20-30</p>
              <p className="text-slate-300">Expected Test Sales</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-blue-400">$14K-$21K</p>
              <p className="text-slate-300">Revenue Target</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-blue-400">50-100</p>
              <p className="text-slate-300">Email Captures</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-3xl font-bold font-mono text-blue-400">25-40</p>
              <p className="text-slate-300">Consultations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Weeks */}
      {[
        { title: "Week 1: Setup & Launch", data: week1Data, color: "emerald", subtitle: "Foundation building and first traffic" },
        { title: "Week 2: Nurture & Trust Building", data: week2Data, color: "blue", subtitle: "Email sequence and organic content" },
        { title: "Week 3: Conversion Sprint", data: week3Data, color: "amber", subtitle: "Aggressive selling with urgency" },
        { title: "Week 4: Scale & Optimize", data: week4Data, color: "purple", subtitle: "Maximize revenue and plan next phase" }
      ].map((week, weekIdx) => (
        <section key={weekIdx} className={`py-16 ${weekIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center`}>
                <span className={`text-2xl font-bold text-blue-700`}>W{weekIdx + 1}</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold">{week.title}</h2>
                <p className="text-slate-600">{week.subtitle}</p>
              </div>
            </div>

            <div className="space-y-6">
              {week.data.map((day, dayIdx) => {
                // Use darker blue shades for better contrast (300-800 range)
                const shadeIndex = day.day - 1
                const headerShades = ['blue-500', 'blue-600', 'blue-700', 'blue-800', 'blue-900', 'blue-950', 'blue-600']
                const bgShade = headerShades[shadeIndex % headerShades.length]

                return (
                <div key={day.day} className={`rounded-xl border-2 border-blue-200 overflow-hidden ${weekIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                  <div className="bg-blue-600 text-white p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="bg-white text-blue-600 px-3 py-1 rounded-lg text-lg font-bold font-mono">Day {day.day}</span>
                      <h3 className="text-xl font-bold">{day.title}</h3>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="bg-blue-700 px-3 py-1 rounded-full">⏱ {day.time}</span>
                      <span className="bg-blue-700 px-3 py-1 rounded-full">🎯 {day.kpi}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-6">
                      <h4 className="font-bold text-slate-900 mb-3">Step-by-Step Instructions:</h4>
                      <ul className="space-y-2">
                        {day.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-slate-400 mt-1">•</span>
                            <span className="text-slate-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">🛠</span>
                        <h4 className="font-bold text-slate-900">Tools Needed:</h4>
                      </div>
                      <p className="text-blue-800 font-medium">{day.tools}</p>
                    </div>
                  </div>
                </div>
              )})}
            </div>

            <div className={`mt-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-200`}>
              <h4 className={`font-bold text-blue-800 mb-2`}>Week {weekIdx + 1} Target</h4>
              {weekIdx === 0 && <p className="text-slate-700">30-50 leads captured | Landing page live | Ads running | Welcome sequence active</p>}
              {weekIdx === 1 && <p className="text-slate-700">50-100 total leads | 5-15 consultations booked | Trust content created | Nurture sequence running</p>}
              {weekIdx === 2 && <p className="text-slate-700">10-15 tests sold | Urgency campaigns live | Testimonials created | Objection handling content</p>}
              {weekIdx === 3 && <p className="text-slate-700">10-15 additional tests sold | Referral program live | Scaling winners | 30-day review complete</p>}
            </div>
          </div>
        </section>
      ))}

      {/* Free Tools Summary */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-2">Free Tools Summary</h2>
          <p className="text-slate-600 mb-8">Everything you need to implement this plan - all free or with generous free tiers</p>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-emerald-600 text-white">
                  <th className="text-left p-4 rounded-tl-lg">Category</th>
                  <th className="text-left p-4">Free Tool</th>
                  <th className="text-left p-4 rounded-tr-lg">What It Does</th>
                </tr>
              </thead>
              <tbody>
                {freeTools.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="p-4 font-medium">{item.category || '—'}</td>
                    <td className="p-4">
                      <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                        {item.tool}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{item.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final Summary */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">30-Day Realistic Targets</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 text-blue-400">By Week</h3>
              <ul className="space-y-2">
                <li className="flex justify-between"><span>Week 1:</span><span className="font-mono">30-50 leads</span></li>
                <li className="flex justify-between"><span>Week 2:</span><span className="font-mono">50-100 leads, 5-15 consults</span></li>
                <li className="flex justify-between"><span>Week 3:</span><span className="font-mono">10-15 tests sold</span></li>
                <li className="flex justify-between"><span>Week 4:</span><span className="font-mono">10-15 tests sold</span></li>
              </ul>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 text-blue-400">Total Results</h3>
              <ul className="space-y-2">
                <li className="flex justify-between"><span>Consultations:</span><span className="font-mono">25-40</span></li>
                <li className="flex justify-between"><span>Test Sales:</span><span className="font-mono">20-30</span></li>
                <li className="flex justify-between"><span>Revenue:</span><span className="font-mono">$14K-$21K</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
