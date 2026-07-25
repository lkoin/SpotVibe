'use client'

import { useState } from 'react'
import { Heart, MessageCircle, Navigation, Star } from 'lucide-react'

const PARTICLES = [
  { tx: '-22px', ty: '-26px' },
  { tx: '20px', ty: '-30px' },
  { tx: '-30px', ty: '4px' },
  { tx: '30px', ty: '6px' },
  { tx: '-12px', ty: '-34px' },
  { tx: '14px', ty: '-36px' },
]

export function SpotCard() {
  const [saved, setSaved] = useState(false)
  const [burst, setBurst] = useState(false)

  const toggleSave = () => {
    setSaved((s) => {
      if (!s) {
        setBurst(true)
        window.setTimeout(() => setBurst(false), 650)
      }
      return !s
    })
  }

  return (
    <article className="relative h-full w-full overflow-hidden rounded-[2.25rem] shadow-2xl">
      <img
        src="/images/vinyl-coffee.png"
        alt="Interior of the Secret Vinyl & Coffee Lab, a basement espresso bar with neon lighting and vintage record players"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />

      {/* top badges */}
      <div className="absolute inset-x-5 top-5 flex items-start justify-between">
        <span className="flex items-center gap-1.5 rounded-full border border-neon-lime/40 bg-black/50 px-3 py-2 text-xs font-bold text-neon-lime backdrop-blur-md">
          {'🔓 Secret Spot'}
        </span>
        <span className="glow-pink flex items-center gap-1.5 rounded-full bg-neon-pink px-3 py-2 text-xs font-bold text-white">
          {'🔥 92 saved today'}
        </span>
      </div>

      {/* bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-6 pb-8 pt-20">
        <div className="flex items-center gap-2 text-sm">
          <span className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 font-bold text-white backdrop-blur-md">
            <Star className="size-4 fill-neon-lime text-neon-lime" />
            4.9
          </span>
          <span className="text-white/70">Speakeasy Vibe</span>
          <span className="text-white/30">•</span>
          <span className="text-white/70">2.1 km</span>
        </div>

        <h2 className="mt-3 text-balance text-[2rem] font-extrabold leading-[1.02] tracking-tight text-white">
          Secret Vinyl & Coffee Lab
        </h2>
        <p className="mt-2.5 max-w-[92%] text-pretty text-sm leading-relaxed text-white/70">
          Hidden basement espresso bar with vintage record players and cinematic
          lighting.
        </p>

        {/* premium flat action row */}
        <div className="mt-6 flex items-center gap-3">
          <div className="relative flex-1">
            {/* particle burst */}
            {burst
              ? PARTICLES.map((p, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className="save-particle pointer-events-none absolute left-1/2 top-1/2 size-1.5 rounded-full bg-emerald-300"
                    style={
                      {
                        '--tx': p.tx,
                        '--ty': p.ty,
                      } as React.CSSProperties
                    }
                  />
                ))
              : null}
            <button
              type="button"
              onClick={toggleSave}
              aria-pressed={saved}
              aria-label="Save this spot"
              className={`flex h-14 w-full items-center justify-center gap-2 rounded-2xl border text-sm font-bold backdrop-blur-xl transition-all active:scale-95 ${
                saved
                  ? 'glow-lime border-emerald-400 bg-emerald-400 text-black'
                  : 'save-idle-glow border-emerald-400/40 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20'
              }`}
            >
              <Heart className={`size-5 ${saved ? 'fill-current' : ''}`} />
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>

          <button
            type="button"
            aria-label="Navigate and plan a visit"
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-neon-pink to-neon-violet text-sm font-bold text-white shadow-lg shadow-neon-pink/30 transition-all hover:brightness-110 active:scale-95"
          >
            <Navigation className="size-5 fill-current" />
            Navigate
          </button>

          <button
            type="button"
            aria-label="View 142 reviews"
            className="relative flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/90 backdrop-blur-xl transition-all hover:bg-white/10 active:scale-95"
          >
            <MessageCircle className="size-6" />
            <span className="absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center rounded-full bg-neon-pink px-1 py-0.5 text-[10px] font-bold text-white">
              142
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}
