import { ChevronRight } from 'lucide-react'

const VIBES = [
  { title: 'Night Viewpoints', count: '12 spots', img: '/images/night-viewpoint.png' },
  { title: 'Late Night Bites', count: '28 spots', img: '/images/late-night-bites.png' },
  { title: 'Hidden Bars', count: '9 spots', img: '/images/hidden-bars.png' },
]

export function VibesSection() {
  return (
    <section className="mt-8">
      <div className="mb-4 flex items-end justify-between px-1">
        <div>
          <h3 className="text-lg font-extrabold tracking-tight text-white">
            Vibes for Tonight
          </h3>
          <p className="mt-0.5 text-xs text-white/50">Curated collections near you</p>
        </div>
        <button
          type="button"
          className="flex items-center gap-0.5 text-xs font-semibold text-neon-pink transition-opacity hover:opacity-80"
        >
          See all
          <ChevronRight className="size-3.5" />
        </button>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-1">
        {VIBES.map((vibe) => (
          <button
            key={vibe.title}
            type="button"
            className="group relative h-44 w-52 shrink-0 overflow-hidden rounded-[1.75rem] text-left shadow-lg transition-transform active:scale-[0.97]"
          >
            <img
              src={vibe.img || '/placeholder.svg'}
              alt={vibe.title}
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute inset-x-4 bottom-4">
              <p className="text-base font-bold leading-tight text-white">{vibe.title}</p>
              <p className="mt-1 inline-flex rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/80 backdrop-blur-md">
                {vibe.count}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
