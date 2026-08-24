# Cleanse Marketing Strategy HTML Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a self-contained HTML page using Tailwind CSS that presents a 30-day marketing strategy with daily KPI targets and a 90-day overview for Cleanse Naturopathy.

**Architecture:** Single HTML file with Tailwind CSS via CDN. No external dependencies, no build step. All styles inline using Tailwind utility classes. Content hardcoded for immediate team use.

**Tech Stack:** HTML5, Tailwind CSS (CDN), Unsplash Source API for images.

---

## Task 1: Create HTML skeleton with Tailwind CDN

**Files:**
- Create: `marketing-strategy.html`

- [ ] **Step 1: Create the HTML structure with Tailwind CDN**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cleanse 30-Day Marketing Strategy</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        cleanse: {
                            primary: '#0d7a5c',
                            accent: '#f59e0b',
                            dark: '#1e293b',
                        }
                    },
                    fontFamily: {
                        serif: ['Playfair Display', 'Georgia', 'serif'],
                        sans: ['Inter', 'system-ui', 'sans-serif'],
                        mono: ['JetBrains Mono', 'Monaco', 'monospace'],
                    }
                }
            }
        }
    </script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
</head>
<body class="bg-slate-50 text-slate-900 font-sans">
    <!-- Content will go here -->
</body>
</html>
```

- [ ] **Step 2: Verify the file opens in browser**

Run: `open marketing-strategy.html`
Expected: Browser opens with blank white page (no errors in console)

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add HTML skeleton with Tailwind CDN"
```

---

## Task 2: Build Hero Section with KPI Hero

**Files:**
- Modify: `marketing-strategy.html` (add hero section after `<body>`)

- [ ] **Step 1: Add the hero section with massive KPI**

```html
<body class="bg-slate-50 text-slate-900 font-sans">
    <!-- Hero Section -->
    <section class="min-h-screen flex flex-col justify-center items-center relative bg-slate-900 text-white overflow-hidden">
        <!-- Background Image -->
        <div class="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80"
                 alt="Wellness journey"
                 class="w-full h-full object-cover opacity-20">
        </div>

        <!-- Content -->
        <div class="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <!-- Primary KPI -->
            <div class="mb-8">
                <p class="text-emerald-400 text-lg md:text-xl font-medium mb-4 tracking-wide">30-DAY TARGET</p>
                <h1 class="text-6xl md:text-8xl lg:text-9xl font-bold font-serif text-white mb-4">
                    $17,500
                </h1>
                <p class="text-2xl md:text-3xl text-slate-300">Revenue</p>
            </div>

            <!-- Secondary Metrics Strip -->
            <div class="flex flex-wrap justify-center gap-6 md:gap-12 mt-12">
                <div class="text-center">
                    <div class="text-4xl md:text-5xl font-mono font-bold text-emerald-400">250</div>
                    <div class="text-sm md:text-base text-slate-400 mt-1">Leads</div>
                </div>
                <div class="text-4xl text-slate-600">→</div>
                <div class="text-center">
                    <div class="text-4xl md:text-5xl font-mono font-bold text-amber-400">50</div>
                    <div class="text-sm md:text-base text-slate-400 mt-1">Consultations</div>
                </div>
                <div class="text-4xl text-slate-600">→</div>
                <div class="text-center">
                    <div class="text-4xl md:text-5xl font-mono font-bold text-white">25</div>
                    <div class="text-sm md:text-base text-slate-400 mt-1">Tests Sold</div>
                </div>
            </div>

            <!-- Mission Statement -->
            <p class="mt-16 text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                A focused sprint to build trust, capture leads, and drive fast sales through targeted nurture sequences.
            </p>
        </div>

        <!-- Scroll Indicator -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
        </div>
    </section>
```

- [ ] **Step 2: Verify hero displays correctly**

Run: `open marketing-strategy.html`
Expected: Hero section shows with $17,500 large KPI, metrics strip, background image, and scroll indicator

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add hero section with primary KPI"
```

---

## Task 3: Build Week 1 Section - Launch & Capture

**Files:**
- Modify: `marketing-strategy.html` (add Week 1 section after hero)

- [ ] **Step 1: Add Week 1 header banner**

```html
    <!-- Week 1 Section -->
    <section class="py-16 bg-slate-50">
        <div class="max-w-6xl mx-auto px-4">
            <!-- Week Header -->
            <div class="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white p-8 md:p-12 rounded-2xl mb-8 shadow-xl relative overflow-hidden">
                <div class="absolute inset-0 opacity-10">
                    <img src="https://images.unsplash.com/photo-1499209974431-2761476ca880?w=1920&q=80"
                         alt="New beginnings"
                         class="w-full h-full object-cover">
                </div>
                <div class="relative z-10">
                    <p class="text-emerald-200 text-sm md:text-base font-medium tracking-wider mb-2">WEEK 1 · DAYS 1-7</p>
                    <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-3">200 Leads</h2>
                    <p class="text-xl md:text-2xl text-emerald-100">Launch & Capture</p>
                    <p class="mt-4 text-emerald-200 max-w-2xl">
                        Lead magnet live, traffic flowing, list building. Focus on capturing first 200 qualified leads.
                    </p>
                </div>
            </div>
```

- [ ] **Step 2: Add Week 1 daily targets grid**

```html
            <!-- Daily Targets Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Day 1 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 1</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">30</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Set up lead magnet (health assessment checklist), create landing page</div>
                </div>

                <!-- Day 2 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 2</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">35</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Launch traffic source (ads, content, partnerships)</div>
                </div>

                <!-- Day 3 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 3</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">30</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Optimize landing page, A/B test headline</div>
                </div>

                <!-- Day 4 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 4</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">30</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Scale winning ad sets, launch retargeting pixel</div>
                </div>

                <!-- Day 5 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 5</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">25</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Email welcome sequence setup, automation test</div>
                </div>

                <!-- Day 6 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 6</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">30</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Content marketing push, social media amplification</div>
                </div>

                <!-- Day 7 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">DAY 7</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-emerald-600 mb-2">20</div>
                    <div class="text-sm text-slate-500 mb-4">Leads</div>
                    <div class="text-slate-700 font-medium">Weekly review, optimize for Week 2 nurture phase</div>
                </div>
            </div>

            <!-- Week Summary -->
            <div class="mt-8 bg-emerald-50 rounded-xl p-6 border border-emerald-200">
                <div class="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <p class="text-sm text-emerald-600 font-medium">WEEK 1 TOTAL</p>
                        <p class="text-3xl font-bold text-emerald-700 mt-1">200 Leads Captured</p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-slate-500">Cost Per Lead Target</p>
                        <p class="text-xl font-semibold text-slate-700">$5-8</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 3: Verify Week 1 displays correctly**

Run: `open marketing-strategy.html`
Expected: Week 1 section shows with header banner, 7 daily target cards, and week summary

- [ ] **Step 4: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add Week 1 section with daily targets"
```

---

## Task 4: Build Week 2 Section - Nurture & Trust

**Files:**
- Modify: `marketing-strategy.html` (add Week 2 section)

- [ ] **Step 1: Add Week 2 header and daily targets**

```html
    <!-- Week 2 Section -->
    <section class="py-16 bg-white">
        <div class="max-w-6xl mx-auto px-4">
            <!-- Week Header -->
            <div class="bg-gradient-to-r from-blue-700 to-blue-600 text-white p-8 md:p-12 rounded-2xl mb-8 shadow-xl relative overflow-hidden">
                <div class="absolute inset-0 opacity-10">
                    <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&q=80"
                         alt="Trust and communication"
                         class="w-full h-full object-cover">
                </div>
                <div class="relative z-10">
                    <p class="text-blue-200 text-sm md:text-base font-medium tracking-wider mb-2">WEEK 2 · DAYS 8-14</p>
                    <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-3">50 Consultations</h2>
                    <p class="text-xl md:text-2xl text-blue-100">Nurture & Trust</p>
                    <p class="mt-4 text-blue-200 max-w-2xl">
                        Email/SMS sequences firing, authority content, engagement. Convert leads into booked consultations.
                    </p>
                </div>
            </div>

            <!-- Daily Targets Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Day 8 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 8</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">6</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">Welcome email blast, consultation offer launch</div>
                </div>

                <!-- Day 9 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 9</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">7</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">Educational content: "What Your DNA Reveals"</div>
                </div>

                <!-- Day 10 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 10</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">7</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">Social proof email (testimonials, case studies)</div>
                </div>

                <!-- Day 11 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 11</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">8</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">Privacy & security trust-building content</div>
                </div>

                <!-- Day 12 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 12</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">7</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">SMS sequence launch, direct booking push</div>
                </div>

                <!-- Day 13 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 13</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">8</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">Urgency: "Limited spots this week" email</div>
                </div>

                <!-- Day 14 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DAY 14</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-blue-600 mb-2">7</div>
                    <div class="text-sm text-slate-500 mb-4">Consultations</div>
                    <div class="text-slate-700 font-medium">Week 3 prep: sales scripts, objection handling</div>
                </div>
            </div>

            <!-- Week Summary -->
            <div class="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-200">
                <div class="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <p class="text-sm text-blue-600 font-medium">WEEK 2 TOTAL</p>
                        <p class="text-3xl font-bold text-blue-700 mt-1">50 Consultations Booked</p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-slate-500">Email Open Rate Target</p>
                        <p class="text-xl font-semibold text-slate-700">35-45%</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 2: Verify Week 2 displays**

Run: `open marketing-strategy.html`
Expected: Week 2 section shows with blue theme, consultation targets

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add Week 2 Nurture & Trust section"
```

---

## Task 5: Build Week 3 Section - Conversion Sprint

**Files:**
- Modify: `marketing-strategy.html` (add Week 3 section)

- [ ] **Step 1: Add Week 3 header and daily targets**

```html
    <!-- Week 3 Section -->
    <section class="py-16 bg-slate-50">
        <div class="max-w-6xl mx-auto px-4">
            <!-- Week Header -->
            <div class="bg-gradient-to-r from-amber-600 to-amber-500 text-white p-8 md:p-12 rounded-2xl mb-8 shadow-xl relative overflow-hidden">
                <div class="absolute inset-0 opacity-10">
                    <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=80"
                         alt="Success and achievement"
                         class="w-full h-full object-cover">
                </div>
                <div class="relative z-10">
                    <p class="text-amber-100 text-sm md:text-base font-medium tracking-wider mb-2">WEEK 3 · DAYS 15-21</p>
                    <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-3">15 Tests Sold · $10,500</h2>
                    <p class="text-xl md:text-2xl text-amber-100">Conversion Sprint</p>
                    <p class="mt-4 text-amber-100 max-w-2xl">
                        Closing sales, urgency, offers. Convert consultations into paid test sales.
                    </p>
                </div>
            </div>

            <!-- Daily Targets Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Day 15 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 15</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">2</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $1,400</div>
                    <div class="text-slate-700 font-medium">Limited-time offer: "Book by Friday, get $150 off"</div>
                </div>

                <!-- Day 16 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 16</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">2</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $1,400</div>
                    <div class="text-slate-700 font-medium">Phone follow-up to booked consultations</div>
                </div>

                <!-- Day 17 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 17</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">2</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $1,400</div>
                    <div class="text-slate-700 font-medium">Objection handling email sequence</div>
                </div>

                <!-- Day 18 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 18</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">3</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $2,100</div>
                    <div class="text-slate-700 font-medium">"24 hours left" urgency campaign</div>
                </div>

                <!-- Day 19 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 19</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">2</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $1,400</div>
                    <div class="text-slate-700 font-medium">Testimonial social proof push</div>
                </div>

                <!-- Day 20 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 20</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">2</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $1,400</div>
                    <div class="text-slate-700 font-medium">Personal outreach to warm leads</div>
                </div>

                <!-- Day 21 -->
                <div class="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-500 hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">DAY 21</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-amber-600 mb-2">2</div>
                    <div class="text-sm text-slate-500 mb-4">Tests · $1,400</div>
                    <div class="text-slate-700 font-medium">Week 4 prep: optimize winners, plan referrals</div>
                </div>
            </div>

            <!-- Week Summary -->
            <div class="mt-8 bg-amber-50 rounded-xl p-6 border border-amber-200">
                <div class="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <p class="text-sm text-amber-600 font-medium">WEEK 3 TOTAL</p>
                        <p class="text-3xl font-bold text-amber-700 mt-1">15 Tests · $10,500 Revenue</p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-slate-500">Conversion Rate Target</p>
                        <p class="text-xl font-semibold text-slate-700">30%</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 2: Verify Week 3 displays**

Run: `open marketing-strategy.html`
Expected: Week 3 section with amber/gold theme, sales targets

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add Week 3 Conversion Sprint section"
```

---

## Task 6: Build Week 4 Section - Scale & Optimize

**Files:**
- Modify: `marketing-strategy.html` (add Week 4 section)

- [ ] **Step 1: Add Week 4 header and daily targets**

```html
    <!-- Week 4 Section -->
    <section class="py-16 bg-white">
        <div class="max-w-6xl mx-auto px-4">
            <!-- Week Header -->
            <div class="bg-gradient-to-r from-purple-700 to-purple-600 text-white p-8 md:p-12 rounded-2xl mb-8 shadow-xl relative overflow-hidden">
                <div class="absolute inset-0 opacity-10">
                    <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
                         alt="Growth and scale"
                         class="w-full h-full object-cover">
                </div>
                <div class="relative z-10">
                    <p class="text-purple-200 text-sm md:text-base font-medium tracking-wider mb-2">WEEK 4 · DAYS 22-30</p>
                    <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-3">10 Tests + 50 Referrals · $7,000</h2>
                    <p class="text-xl md:text-2xl text-purple-100">Scale & Optimize</p>
                    <p class="mt-4 text-purple-200 max-w-2xl">
                        Double down on winners, launch referral program, optimize and scale what's working.
                    </p>
                </div>
            </div>

            <!-- Daily Targets Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Day 22 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 22</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">Testimonial requests from Week 3 customers</div>
                </div>

                <!-- Day 23 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 23</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">Launch referral program officially</div>
                </div>

                <!-- Day 24 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 24</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">Retargeting campaign to warm leads</div>
                </div>

                <!-- Day 25 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 25</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">2+5</div>
                    <div class="text-sm text-slate-500 mb-4">Tests + Referrals</div>
                    <div class="text-slate-700 font-medium">Scale top-performing ad set 2x</div>
                </div>

                <!-- Day 26 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 26</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">Content: Case study from early customers</div>
                </div>

                <!-- Day 27 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 27</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">Optimize email sequences based on data</div>
                </div>

                <!-- Day 28 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 28</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">SMS broadcast to warm list</div>
                </div>

                <!-- Day 29 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 29</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">Week 30 prep and planning</div>
                </div>

                <!-- Day 30 -->
                <div class="bg-slate-50 rounded-xl p-6 shadow-lg border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">DAY 30</span>
                    </div>
                    <div class="text-4xl font-mono font-bold text-purple-600 mb-2">1+5</div>
                    <div class="text-sm text-slate-500 mb-4">Test + Referrals</div>
                    <div class="text-slate-700 font-medium">30-day review, celebrate wins, plan 90-day</div>
                </div>
            </div>

            <!-- Week Summary -->
            <div class="mt-8 bg-purple-50 rounded-xl p-6 border border-purple-200">
                <div class="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <p class="text-sm text-purple-600 font-medium">WEEK 4 TOTAL</p>
                        <p class="text-3xl font-bold text-purple-700 mt-1">10 Tests + 50 Referrals · $7,000</p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-slate-500">Referral Rate Target</p>
                        <p class="text-xl font-semibold text-slate-700">20%</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 2: Verify Week 4 displays**

Run: `open marketing-strategy.html`
Expected: Week 4 section with purple theme, tests + referrals

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add Week 4 Scale & Optimize section"
```

---

## Task 7: Build 90-Day Overview Section

**Files:**
- Modify: `marketing-strategy.html` (add 90-day section)

- [ ] **Step 1: Add 90-day overview with milestones**

```html
    <!-- 90-Day Overview Section -->
    <section class="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div class="absolute inset-0 opacity-15">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
                 alt="Vision and horizon"
                 class="w-full h-full object-cover">
        </div>

        <div class="max-w-6xl mx-auto px-4 relative z-10">
            <!-- Header -->
            <div class="text-center mb-12">
                <p class="text-emerald-400 text-sm md:text-base font-medium tracking-wider mb-3">THE ROAD AHEAD</p>
                <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-4">90-Day Vision</h2>
                <p class="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto">
                    Beyond the sprint: Building sustainable growth for Cleanse
                </p>
            </div>

            <!-- Quarterly Target -->
            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-12 border border-white/20">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    <div class="text-center">
                        <p class="text-slate-400 text-sm mb-2">Leads</p>
                        <p class="text-4xl md:text-5xl font-mono font-bold text-emerald-400">750+</p>
                    </div>
                    <div class="text-center">
                        <p class="text-slate-400 text-sm mb-2">Tests Sold</p>
                        <p class="text-4xl md:text-5xl font-mono font-bold text-amber-400">75+</p>
                    </div>
                    <div class="text-center col-span-2 md:col-span-2">
                        <p class="text-slate-400 text-sm mb-2">Revenue</p>
                        <p class="text-4xl md:text-5xl font-mono font-bold text-white">$52,500+</p>
                    </div>
                </div>
            </div>

            <!-- Phases -->
            <div class="space-y-8">
                <!-- Phase 1 -->
                <div class="flex gap-6 items-start">
                    <div class="flex-shrink-0 w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        30
                    </div>
                    <div class="flex-1 bg-white/5 rounded-xl p-6 border border-white/10">
                        <h3 class="text-xl font-bold mb-2">Phase 1: Foundation (Complete)</h3>
                        <p class="text-slate-400">Lead capture infrastructure live, initial sales and case studies built, winning channels identified.</p>
                    </div>
                </div>

                <!-- Phase 2 -->
                <div class="flex gap-6 items-start">
                    <div class="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        60
                    </div>
                    <div class="flex-1 bg-white/5 rounded-xl p-6 border border-white/10">
                        <h3 class="text-xl font-bold mb-2">Phase 2: Scale</h3>
                        <p class="text-slate-400">Double down on best-performing acquisition channels. Launch formal referral program. Build retargeting campaigns. Target: 25 tests sold.</p>
                        <div class="mt-4 flex gap-4 text-sm">
                            <span class="text-emerald-400">→ 250 leads</span>
                            <span class="text-amber-400">→ 25 tests</span>
                            <span class="text-white">→ $17,500</span>
                        </div>
                    </div>
                </div>

                <!-- Phase 3 -->
                <div class="flex gap-6 items-start">
                    <div class="flex-shrink-0 w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        90
                    </div>
                    <div class="flex-1 bg-white/5 rounded-xl p-6 border border-white/10">
                        <h3 class="text-xl font-bold mb-2">Phase 3: Optimize & Expand</h3>
                        <p class="text-slate-400">Test price points and offer variations. Expand content marketing and SEO. Strategic partnerships with complementary health businesses. Target: 35 tests sold.</p>
                        <div class="mt-4 flex gap-4 text-sm">
                            <span class="text-emerald-400">→ 250 leads</span>
                            <span class="text-amber-400">→ 35 tests</span>
                            <span class="text-white">→ $24,500</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 2: Verify 90-day section displays**

Run: `open marketing-strategy.html`
Expected: Dark section with 90-day targets and phase milestones

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add 90-day overview section"
```

---

## Task 8: Build Footer with KPI Summary

**Files:**
- Modify: `marketing-strategy.html` (add footer and close tags)

- [ ] **Step 1: Add footer with final summary**

```html
    <!-- Footer Section -->
    <footer class="py-16 bg-slate-50">
        <div class="max-w-6xl mx-auto px-4">
            <!-- 30-Day Summary -->
            <div class="text-center mb-12">
                <p class="text-sm font-semibold text-emerald-600 tracking-wider mb-4">30-DAY SPRINT SUMMARY</p>
                <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Here's Where We End Up</h2>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    <div class="bg-white rounded-xl p-6 shadow-md">
                        <p class="text-5xl font-mono font-bold text-emerald-600 mb-2">250</p>
                        <p class="text-sm text-slate-600">Leads Captured</p>
                    </div>
                    <div class="bg-white rounded-xl p-6 shadow-md">
                        <p class="text-5xl font-mono font-bold text-blue-600 mb-2">50</p>
                        <p class="text-sm text-slate-600">Consultations</p>
                    </div>
                    <div class="bg-white rounded-xl p-6 shadow-md">
                        <p class="text-5xl font-mono font-bold text-amber-600 mb-2">25</p>
                        <p class="text-sm text-slate-600">Tests Sold</p>
                    </div>
                    <div class="bg-white rounded-xl p-6 shadow-md col-span-2 md:col-span-1">
                        <p class="text-5xl font-mono font-bold text-slate-900 mb-2">$17.5K</p>
                        <p class="text-sm text-slate-600">Revenue</p>
                    </div>
                </div>
            </div>

            <!-- KPI Checklist -->
            <div class="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 max-w-3xl mx-auto">
                <h3 class="text-lg font-bold text-slate-900 mb-4 text-center">Daily KPIs We Track</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div class="flex items-center gap-2">
                        <span class="text-emerald-500">✓</span>
                        <span>Leads captured</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-emerald-500">✓</span>
                        <span>Consultations booked</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-emerald-500">✓</span>
                        <span>Tests sold</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-emerald-500">✓</span>
                        <span>Revenue</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-blue-500">✓</span>
                        <span>Email open rate</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-blue-500">✓</span>
                        <span>SMS response rate</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-amber-500">✓</span>
                        <span>Cost per lead</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-purple-500">✓</span>
                        <span>Referral leads</span>
                    </div>
                </div>
            </div>

            <!-- Team Motivation -->
            <div class="mt-12 text-center">
                <p class="text-xl md:text-2xl font-serif text-slate-700 max-w-2xl mx-auto leading-relaxed">
                    "Every consultation booked is a life we can help transform. Every test sold is someone on their path to optimal health. Let's make it happen."
                </p>
                <p class="mt-8 text-slate-500 text-sm">
                    Cleanse Marketing Strategy · January 2025
                </p>
            </div>
        </div>
    </footer>

    <!-- Smooth Scroll Script -->
    <script>
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    </script>
</body>
</html>
```

- [ ] **Step 2: Verify complete page displays**

Run: `open marketing-strategy.html`
Expected: Full page displays from hero through footer, all sections visible

- [ ] **Step 3: Commit**

```bash
git add marketing-strategy.html
git commit -m "feat: add footer with KPI summary and close page"
```

---

## Task 9: Final Review and Test

**Files:**
- Verify: `marketing-strategy.html` (complete page)

- [ ] **Step 1: Open and review complete page**

Run: `open marketing-strategy.html`
Expected: Full page loads correctly, all images display, responsive on different viewport sizes

- [ ] **Step 2: Test responsive behavior**

Resize browser window to mobile (< 768px), tablet (768-1024px), and desktop (> 1024px)
Expected: Layout adapts correctly - single column on mobile, 2-3 columns on larger screens

- [ ] **Step 3: Verify all Unsplash images load**

Check browser network tab for failed image requests
Expected: All 7 Unsplash images load successfully (hero + 6 week/90-day backgrounds)

- [ ] **Step 4: Final commit if needed**

```bash
git add marketing-strategy.html
git commit -m "chore: final review and polish complete"
```

---

## Summary

This plan creates a single, self-contained HTML file that presents Cleanse's 30-day marketing strategy with:
- Hero section with massive KPI ($17,500 revenue target)
- Four week sections with daily target cards
- 90-day overview with phase milestones
- Footer with KPI checklist and team motivation

Total commits: 9
Estimated time: 45-60 minutes
