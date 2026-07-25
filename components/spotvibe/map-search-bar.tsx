import { Search, SlidersHorizontal } from 'lucide-react'

export function MapSearchBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-30 px-4 pt-4">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-3 backdrop-blur-2xl">
        <Search className="size-4 shrink-0 text-white/50" />
        <input
          type="text"
          placeholder="Search secret bars, cafes, views..."
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="button"
          aria-label="Open filters"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-neon-pink to-neon-violet text-white transition-transform active:scale-90"
        >
          <SlidersHorizontal className="size-4" />
        </button>
      </div>
    </div>
  )
}
