import { NavLink, Outlet } from 'react-router-dom'
import type { ReactNode } from 'react'
import {
  HomeIcon,
  GridIcon,
  SunIcon,
  RefreshIcon,
  CompassIcon,
  HistoryIcon,
  CogIcon,
  ChartIcon,
  LinkIcon,
} from '../common/Icons'

interface NavItem {
  to: string
  label: string
  icon: (p: { className?: string }) => ReactNode
  end?: boolean
}

// Full navigation (desktop sidebar).
const NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, end: true },
  { to: '/domains', label: 'Domains', icon: GridIcon },
  { to: '/examen', label: 'Examen', icon: SunIcon },
  { to: '/review/weekly', label: 'Review', icon: RefreshIcon },
  { to: '/trends', label: 'Trends', icon: ChartIcon },
  { to: '/foundation', label: 'Foundation', icon: CompassIcon },
  { to: '/history', label: 'History', icon: HistoryIcon },
  { to: '/integrations', label: 'Integrations', icon: LinkIcon },
  { to: '/data', label: 'Data & Backup', icon: CogIcon },
]

// Condensed bottom bar (mobile). "More" opens the full list.
const BOTTOM: NavItem[] = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/domains', label: 'Domains', icon: GridIcon },
  { to: '/examen', label: 'Examen', icon: SunIcon },
  { to: '/review/weekly', label: 'Review', icon: RefreshIcon },
  { to: '/more', label: 'More', icon: GridIcon },
]

export function AppShell() {
  return (
    <div className="min-h-screen flex flex-col sm:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden sm:flex sm:flex-col sm:w-60 sm:shrink-0 border-r border-parchment-deep bg-white/60 px-4 py-6">
        <div className="px-2 mb-8">
          <p className="font-serif text-xl text-ink leading-tight">Command Center</p>
          <p className="text-xs text-ink-muted mt-1">Steward every domain.</p>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV.map((item) => (
            <SideLink key={item.to} item={item} />
          ))}
        </nav>
      </aside>

      {/* Mobile top bar */}
      <header className="sm:hidden sticky top-0 z-10 bg-parchment/90 backdrop-blur border-b border-parchment-deep px-4 py-3">
        <p className="font-serif text-lg text-ink">Command Center</p>
      </header>

      {/* Main content */}
      <main className="flex-1 px-4 sm:px-8 py-6 pb-28 sm:pb-10 max-w-3xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-10 bg-white border-t border-parchment-deep safe-bottom">
        <div className="grid grid-cols-5">
          {BOTTOM.map((item) => (
            <BottomLink key={item.to} item={item} />
          ))}
        </div>
      </nav>
    </div>
  )
}

// The "More" menu (mobile) — the secondary destinations.
export function MorePage() {
  const items = NAV.filter((n) => !['/', '/domains', '/examen', '/review/weekly'].includes(n.to))
  return (
    <div>
      <h1 className="font-serif text-2xl text-ink mb-5">More</h1>
      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className="card flex items-center gap-3 px-4 py-3.5 hover:shadow-md transition-shadow"
            >
              <Icon className="h-5 w-5 text-ink-soft" />
              <span className="text-ink font-medium">{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}

function SideLink({ item }: { item: NavItem }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
          isActive ? 'bg-ink text-parchment' : 'text-ink-soft hover:bg-parchment-deep'
        }`
      }
    >
      <Icon className="h-5 w-5" />
      {item.label}
    </NavLink>
  )
}

function BottomLink({ item }: { item: NavItem }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-medium ${
          isActive ? 'text-ink' : 'text-ink-muted'
        }`
      }
    >
      <Icon className="h-5 w-5" />
      {item.label}
    </NavLink>
  )
}
