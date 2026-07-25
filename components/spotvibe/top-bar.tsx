import { ChevronDown, MapPin } from 'lucide-react'

export function TopBar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-4 pt-4">
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/40 px-3 py-2 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <span className="pl-1 text-lg font-extrabold tracking-tight text-gradient-brand">
            SPOTVIBE
          </span>
        </div>

        <button
          type="button"
          className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/10 active:scale-95"
        >
          <MapPin className="size-3.5 text-neon-pink" />
          <span>Warszawa</span>
          <ChevronDown className="size-3.5 text-white/50" />
        </button>

        <button
          type="button"
          aria-label="Open profile"
          className="glow-ring size-9 shrink-0 overflow-hidden rounded-full border-2 border-white/20"
        >
          <img
            src="/images/avatar.png"
            alt="Your profile"
            className="size-full object-cover"
          />
        </button>
      </div>
    </header>
  )
}
