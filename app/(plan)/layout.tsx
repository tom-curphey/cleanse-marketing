import Link from 'next/link'

export default function PlanLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Link href="/plan/overview" className="flex items-center gap-2">
                <span className="text-blue-600 font-bold text-xl">Cleanse</span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-600 font-medium">Growth Strategy</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <Link href="/plan/overview" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors py-5">Overview</Link>
              <Link href="/plan/trust" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors py-5">Trust</Link>
              <Link href="/plan/cashflow" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors py-5">Cashflow</Link>
              <Link href="/plan/human" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors py-5">Human</Link>
              <Link href="/plan/authority" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors py-5">Authority</Link>
              <Link href="/plan/partner" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors py-5">Partner</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16">
        {children}
      </div>
    </>
  )
}
