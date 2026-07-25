'use client'

import { Compass, Heart, Map, User } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'

const ITEMS = [
  { id: 'discover', label: 'Discover', icon: Compass, href: '/' },
  { id: 'map', label: 'Map', icon: Map, href: '/map' },
  { id: 'saved', label: 'Saved', icon: Heart, badge: 3, href: '/' },
  { id: 'profile', label: 'Profile', icon: User, href: '/' },
] as const

export function BottomNav({ initialActive }: { initialActive?: string }) {
  const router = useRouter()
  const pathname = usePathname()

  const activeId =
    initialActive ?? (pathname?.startsWith('/map') ? 'map' : 'discover')

  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 px-6 pb-5">
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/50 px-3 py-2.5 backdrop-blur-2xl">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => router.push(item.href)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className="relative flex flex-1 flex-col items-center gap-1 py-1"
            >
              <span
                className={`relative flex size-10 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? 'glow-pink bg-gradient-to-br from-neon-pink to-neon-violet text-white'
                    : 'text-white/50 hover:text-white/80'
                }`}
              >
                <Icon className="size-5" />
                {item.badge ? (
                  <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-neon-lime text-[10px] font-bold text-black">
                    {item.badge}
                  </span>
                ) : null}
              </span>
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/40'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
