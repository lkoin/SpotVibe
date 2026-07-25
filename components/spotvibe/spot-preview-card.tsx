import { Navigation, Star } from 'lucide-react'
import type { Spot } from '@/lib/spots'

export function SpotPreviewCard({ spot }: { spot: Spot }) {
  return (
    <div className="absolute inset-x-0 bottom-[6.25rem] z-30 px-4">
      <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-black/60 p-3 backdrop-blur-2xl">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
          <img
            src={spot.image || '/placeholder.svg'}
            alt={spot.name}
            className="size-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wide text-neon-pink">
            {spot.category}
          </p>
          <h3 className="truncate text-base font-bold text-white text-balance">
            {spot.name}
          </h3>
          <div className="mt-1 flex items-center gap-3 text-xs text-white/60">
            <span className="flex items-center gap-1">
              <Star className="size-3.5 fill-neon-lime text-neon-lime" />
              <span className="font-semibold text-white">{spot.rating}</span>
            </span>
            <span className="size-1 rounded-full bg-white/30" />
            <span>{spot.distance}</span>
          </div>
        </div>

        <button
          type="button"
          className="glow-pink flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-neon-pink to-neon-violet text-white transition-transform active:scale-90"
          aria-label={`Navigate to ${spot.name}`}
        >
          <Navigation className="size-5 fill-white" />
        </button>
      </div>
    </div>
  )
}
