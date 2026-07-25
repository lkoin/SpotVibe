'use client'

import { useState } from 'react'
import { ChevronUp } from 'lucide-react'
import { VibesSection } from '@/components/spotvibe/vibes-section'

export function VibesSheet() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* collapsed handle floating just above the bottom nav */}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={false}
          aria-label="Show vibes for tonight"
          className="absolute inset-x-0 bottom-[6.75rem] z-30 flex flex-col items-center gap-1.5 py-1"
        >
          <span className="h-1.5 w-12 rounded-full bg-white/30" />
          <span className="flex items-center gap-1 text-[11px] font-semibold tracking-wide text-white/60">
            <ChevronUp className="size-3.5 text-neon-pink" />
            Vibes for Tonight
          </span>
        </button>
      ) : null}

      {/* dim backdrop when open */}
      {open ? (
        <button
          type="button"
          aria-label="Close vibes"
          onClick={() => setOpen(false)}
          className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm"
        />
      ) : null}

      {/* full drawer, seated just above the bottom nav */}
      <div
        className={`absolute inset-x-0 bottom-[5rem] z-50 transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-[130%]'
        }`}
      >
        <div className="rounded-t-[2rem] border-t border-white/10 bg-[#0d0d10]/95 px-4 pb-6 pt-3 backdrop-blur-2xl">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Hide vibes for tonight"
            className="mx-auto mb-1 flex h-6 w-full items-center justify-center"
          >
            <span className="h-1.5 w-12 rounded-full bg-white/25" />
          </button>
          <VibesSection />
        </div>
      </div>
    </>
  )
}
