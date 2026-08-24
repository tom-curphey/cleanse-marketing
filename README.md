# Cleanse Marketing Strategy Plan

A Next.js application presenting 5 strategic growth options for Cleanse, complete with 30-day implementation plans for each strategy.

## Structure

```
/plan/overview - Overview of all 5 strategies
/plan/strategy-[a-e] - Individual strategy overviews
/plan/strategy-[a-e]/30day - 30-day action breakdown with daily tasks, tools, and KPIs
```

## Strategies

- **A: Trust Ladder** - Email nurture approach
- **B: Wallet Opener** - Low-ticket first, then upgrade
- **C: Human Connection** - Consultation-driven sales
- **D: Authority Builder** - Content marketing and organic growth
- **E: Partnership Play** - Borrow trust through practitioner partnerships

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000/plan](http://localhost:3000/plan)

## Build for Production

```bash
npm run build
```

This creates a static export in the `out/` directory ready for deployment.

## Netlify Deployment

### Option 1: Connect GitHub Repository

1. Push this repository to GitHub
2. In Netlify, click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Netlify will detect the Next.js app and configure automatically
5. Deploy!

### Option 2: Manual Deploy

```bash
# Build the site
npm run build

# Deploy to Netlify using CLI
npx netlify-cli deploy --prod --dir=out
```

### Option 3: Drag & Drop

```bash
# Build
npm run build

# Drag the 'out' folder to Netlify dashboard
```

## Configuration

- **Static Export**: Configured in `next.config.js` for optimal performance
- **Netlify Plugin**: `netlify.toml` includes the Next.js plugin for proper deployment
- **Tailwind CSS**: Configured with custom Cleanse brand colors
- **Fonts**: Optimized with Next.js font optimization (Inter, Playfair Display, JetBrains Mono)

## Customization

To update the content:
- Strategy overviews: `app/(plan)/plan/strategy-[a-e]/page.tsx`
- 30-day plans: `app/(plan)/plan/strategy-[a-e]/30day/page.tsx`
- Layout and navigation: `app/(plan)/layout.tsx`
- Overview page: `app/(plan)/plan/overview/page.tsx`
# cleanse-marketing
