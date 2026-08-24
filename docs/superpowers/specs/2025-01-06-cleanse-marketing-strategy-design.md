# Cleanse 30-Day Marketing Strategy - Design Spec

**Date:** 2025-01-06
**Project:** Marketing Strategy Pitch Document
**Client:** Cleanse Naturopathy (cleanse.com.au)
**Target Audience:** Internal Marketing Team

---

## Overview

A visually striking, scrollable HTML page that presents a 30-day marketing sprint with detailed daily targets, followed by a 90-day strategic overview. The page uses Tailwind CSS for styling and Unsplash images for visual impact. KPIs and daily targets are the hero of the design - numbers lead, everything else supports them.

**Business Context:**
- Cleanse Naturopathy: Australian naturopathic clinic since 2005
- High-ticket health testing services ($595-$840 AUD)
- DNA & microbiome testing with personalized programs
- Goal: Fast sales while building long-term trust
- Strategy: Lead magnet → email/SMS subscription → trust building → conversion

---

## Page Structure

### Hero Section
- **Primary metric (massive):** 30-day revenue target (e.g., "$84,000 in 30 Days")
- **Secondary metrics strip:** "Target: 100 leads → 20 sales → $84,000 revenue"
- **Mission line:** One-sentence purpose statement
- **Background:** Subtle Unsplash image (health/wellness theme)
- **Scroll indicator:** Animated down arrow

### Week 1-4 Sections
Each week follows this pattern:

1. **Week header banner**
   - Bold numeric goal (e.g., "Week 1: 200 Leads")
   - Brief theme description
   - Full-bleed Unsplash image background

2. **Daily targets grid**
   - Large cards for each day (Days 1-7, 8-14, 15-21, 22-30)
   - Each card shows:
     - **THE NUMBER** (Leads/Sales/Revenue - large, tabular)
     - **THE ACTION** (What we're doing - brief)
     - **Context** (One line if needed)
   - Grid layout: 2-3 columns on desktop, 1 column mobile

3. **Week summary card**
   - Weekly totals
   - Key milestone achieved

### 90-Day Overview Section
- **Quarterly target upfront:** Total revenue/leads for 90 days
- **Metric milestones:** Key checkpoints (Days 30, 60, 90)
- **Phase transitions:** Marked by revenue/lead goals
- **Strategic focus areas:** Brief labels for each phase
- **Background:** Expansive Unsplash image (horizon/vision theme)

### Footer
- **Final summary:** 30-day target recap
- **Team motivation:** Closing statement
- **KPI checklist:** What we're tracking daily

---

## 30-Day Strategy Breakdown

### Week 1: Launch & Capture (Days 1-7)
**Focus:** Lead magnet live, traffic flowing, list building

**Daily Target:** Leads captured today

**Key Actions:**
- Day 1: Set up lead magnet (free health guide/checklist)
- Day 2: Launch traffic source (ads, content, or partnerships)
- Day 3-7: Optimize, capture first 200 leads total

**Week Goal:** 200 leads captured

### Week 2: Nurture & Trust (Days 8-14)
**Focus:** Email/SMS sequences firing, authority content, engagement

**Daily Target:** Opens/Clicks + Consultations booked

**Key Actions:**
- Daily value emails (health insights, Cleanse methodology)
- Social proof (testimonials, case studies)
- Trust-building content (privacy, science credibility)
- First consultation bookings

**Week Goal:** 50 consultations booked

### Week 3: Conversion Sprint (Days 15-21)
**Focus:** Closing sales, urgency, offers

**Daily Target:** Sales made + Revenue today

**Key Actions:**
- Limited-time offers (expiring bonuses)
- Follow-up sequences (abandoned consultations)
- Phone sales push (direct outreach)
- Objection handling content

**Week Goal:** 15 tests sold (~$10,500 revenue)

### Week 4: Scale & Optimize (Days 22-30)
**Focus:** Double down on winners, referrals, repeat buyers

**Daily Target:** Revenue + New leads from referrals

**Key Actions:**
- Testimonial requests from new customers
- Referral program launch
- Retargeting warm leads
- Optimize best-performing channels

**Week Goal:** 10 additional tests + 50 referral leads

### 30-Day Total Targets
- **Leads:** 250 captured (200 direct + 50 referrals)
- **Consultations:** 50 booked
- **Tests sold:** 25
- **Revenue:** ~$17,500 (at avg $700 per test)

---

## 90-Day Overview

### Phase 1 (Days 1-30): Foundation
- Lead capture infrastructure live
- Initial sales and case studies built
- Winning channels identified

### Phase 2 (Days 31-60): Scale
- Double down on best-performing acquisition channels
- Launch referral program formally
- Build retargeting campaigns

### Phase 3 (Days 61-90): Optimize
- Test price points/offers
- Expand content marketing
- Strategic partnerships

### 90-Day Targets
- **Leads:** 750+
- **Tests sold:** 75+
- **Revenue:** $52,500+

---

## Visual Design System

### Colors
```css
Primary: Deep teal/forest green - #0d7a5c (naturopathic, trustworthy)
Accent: Warm amber/gold - #f59e0b (urgency, premium)
Background: Off-white - #f8fafc (readability)
Dark sections: Slate - #1e293b (contrast)
Text primary: #0f172a
Text secondary: #64748b
```

### Typography
- **Headlines:** Large serif (Playfair Display or similar) - authority, confidence
- **Numbers/metrics:** Tabular numbers (monospace variant) - alignment, readability
- **Body:** Clean sans-serif (Inter or system font) - readability

### Size Hierarchy
- Hero number: 6rem+ (96px)
- Weekly goal: 4rem (64px)
- Daily target numbers: 2.5rem (40px)
- Section headlines: 2rem (32px)
- Body text: 1rem (16px)

### Unsplash Image Strategy

| Section | Theme | Search Keywords |
|---------|-------|----------------|
| Hero | Health transformation | wellness, health journey, sunrise |
| Week 1 | Momentum, fresh start | new beginning, momentum, energy |
| Week 2 | Connection, trust | communication, trust, conversation |
| Week 3 | Results, success | achievement, success, goals |
| Week 4 | Growth, scale | growth, scale, expansion |
| 90-day | Vision, horizon | horizon, vision, future |

All images: High quality, vertical orientation for hero, horizontal for sections

---

## Technical Implementation

### Tech Stack
- **Single HTML file** (self-contained)
- **Tailwind CSS** (via CDN for standalone)
- **No external dependencies** beyond Tailwind CDN and Unsplash images
- **Responsive:** Mobile-first, breakpoint enhancements

### Tailwind Classes (Key Patterns)

**Hero Section:**
```html
<section class="min-h-screen flex flex-col justify-center items-center relative bg-slate-900 text-white">
  <div class="absolute inset-0">
    <img src="unsplash-url" class="w-full h-full object-cover opacity-30">
  </div>
  <h1 class="text-6xl md:text-8xl font-bold z-10">$84,000</h1>
</section>
```

**Daily Target Cards:**
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="bg-white rounded-lg p-6 shadow-lg border-l-4 border-emerald-600">
    <div class="text-4xl font-mono font-bold text-emerald-600">25</div>
    <div class="text-sm text-slate-600 mt-2">Leads</div>
    <div class="text-sm mt-4">Launch lead magnet, set up landing page</div>
  </div>
</div>
```

**Week Sections:**
```html
<section class="py-16 bg-slate-50">
  <div class="max-w-6xl mx-auto px-4">
    <div class="bg-emerald-700 text-white p-8 rounded-lg mb-8">
      <h2 class="text-5xl font-bold">Week 1: 200 Leads</h2>
      <p class="mt-2">Launch & Capture</p>
    </div>
    <!-- Daily grid -->
  </div>
</section>
```

### Responsive Behavior
- Mobile: Single column, smaller hero text (4rem)
- Tablet: 2-column daily cards
- Desktop: 3-column daily cards, full-width hero

---

## Content Elements

### Lead Magnet Ideas (for strategy context)
1. **Free Health Assessment Checklist** - "5 Signs Your Gut Health Needs Attention"
2. **DNA Health Insights Guide** - "What Your Genes Reveal About Your Health"
3. **Detox Protocol Preview** - "7-Day Gentle Detox Guide"
4. **Food Sensitivity Quiz** - "Could Food Sensitivities Be Causing Your Symptoms?"

### Email/SMS Sequence Themes
- **Welcome:** Immediate value, set expectations
- **Day 1-3:** Educational content, introduce Cleanse methodology
- **Day 4-7:** Social proof, case studies
- **Day 8-14:** Consultation invitation, urgency elements
- **Post-consultation:** Follow-up, objection handling, offer

---

## Success Criteria

The page succeeds if:
1. **Any team member can open it and immediately understand:** What we're doing, what today's target is, what this week's goal is
2. **The numbers are impossible to miss** - no scrolling past to find the target
3. **The visual flow creates momentum** - scrolling feels like progress through the 30 days
4. **The 90-day vision is clear** - where we're going after the sprint
5. **The team feels motivated** - this feels like a plan we can execute and win

---

## Deliverables

1. **Single HTML file:** `marketing-strategy.html`
   - Tailwind via CDN
   - All content included
   - Unsplash images hotlinked
   - No build step required

2. **Location:** `~/code/clients/cleanse-marketing/marketing-strategy.html`

---

## Notes

- All Unsplash images are from Unsplash source API (no API key required)
- Tailwind CDN enables standalone usage
- Page is designed to be viewed on any device without setup
- Content can be updated directly in HTML as strategy evolves
- Print-friendly for team reference if needed
