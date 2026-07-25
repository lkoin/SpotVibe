'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import type { Spot } from '@/lib/spots'

function dotIcon() {
  return L.divIcon({
    className: '',
    html: '<div class="pin-dot"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  })
}

function selectedIcon(spot: Spot) {
  return L.divIcon({
    className: '',
    html: `<div class="pin-selected"><img src="${spot.image}" alt="" /></div>`,
    iconSize: [56, 56],
    iconAnchor: [28, 62],
  })
}

export function MapView({
  spots,
  selectedId,
  onSelect,
}: {
  spots: Spot[]
  selectedId: string
  onSelect: (id: string) => void
}) {
  const center: [number, number] = [52.2319, 21.0067]

  return (
    <MapContainer
      center={center}
      zoom={14}
      zoomControl={false}
      className="spotvibe-map size-full"
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap &copy; CARTO'
      />
      {spots.map((spot) => {
        const isSelected = spot.id === selectedId
        return (
          <Marker
            key={spot.id}
            position={[spot.lat, spot.lng]}
            icon={isSelected ? selectedIcon(spot) : dotIcon()}
            zIndexOffset={isSelected ? 1000 : 0}
            eventHandlers={{ click: () => onSelect(spot.id) }}
          />
        )
      })}
    </MapContainer>
  )
}
