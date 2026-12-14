import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import logo from '@/assets/nopitown-logo.svg?url'

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
      <aside className="border-b border-gold/25 bg-ink p-5 text-white md:border-r md:border-b-0 md:p-7">
        <div className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold">
          <img src={logo} alt="" width={36} height={36} />
          <span>
            Nopi<span className="italic">tools</span>
          </span>
        </div>
        <nav aria-label="Dashboard" className="flex gap-2 md:flex-col">
          {(
            [
              ['/icon-me', 'Icon Me'],
              ['/post-me', 'Post Me'],
            ] as const
          ).map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold no-underline focus-visible:outline-gold"
              activeProps={{ className: 'bg-gold text-ink hover:bg-gold-hover' }}
              inactiveProps={{
                className: 'text-white/85 hover:bg-white/10 hover:text-white',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      {/* Pages set their own width, so one can add a side panel. */}
      <main className="min-w-0">{children}</main>
    </div>
  )
}
