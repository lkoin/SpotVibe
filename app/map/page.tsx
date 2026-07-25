'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { BottomNav } from '@/components/spotvibe/bottom-nav'
import { MapSearchBar } from '@/components/spotvibe/map-search-bar'
import { SpotPreviewCard } from '@/components/spotvibe/spot-preview-card'
import { SPOTS } from '@/lib/spots'

const MapView = dynamic(
  () => import('@/components/spotvibe/map-view').then((m) => m.MapView),
  {
    ssr: false,
    loading: () => <div className="size-full bg-[#09090B]" />,
  },
)

export default function MapPage() {
  const [selectedId, setSelectedId] = useState<string>(SPOTS[0].id)
  const selected = SPOTS.find((s) => s.id === selectedId) ?? SPOTS[0]

  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden bg-black p-0 sm:p-6">
      {/* iPhone 15 Pro frame */}
      <div className="relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-[#09090B] sm:h-[932px] sm:rounded-[3rem] sm:border-8 sm:border-black sm:shadow-2xl">
        {/* full-screen map */}
        <div className="absolute inset-0 z-0">
          <MapView
            spots={SPOTS}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        {/* dark vignette for contrast on floating controls */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

        <MapSearchBar />
        <SpotPreviewCard spot={selected} />
        <BottomNav initialActive="map" />
      </div>
    </main>
  )
}
