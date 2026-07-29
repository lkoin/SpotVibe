import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import { Locate } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SPOTS as FALLBACK_SPOTS } from '../lib/spots'
import { useLocation } from '../context/locationContext'
import { fetchSpots, type MappedSpot } from '../api/spotsApi'
import { MapSearchBar } from './MapSearchBar'
import { SpotPreviewCard } from './SpotPreviewCard'
import { useSpotFilters } from '../context/spotFiltersContext'

const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#121214' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#121214' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#7c7c82' }] },
  { featureType: 'administrative.country', elementType: 'geometry.stroke', stylers: [{ color: '#2c2c2e' }] },
  { featureType: 'administrative.province', elementType: 'geometry.stroke', stylers: [{ color: '#2c2c2e' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#9a9a9e' }] },
  { featureType: 'poi.business', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.medical', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.government', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.school', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.place_of_worship', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.sports_complex', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.attraction', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1a2e1a' }] },
  { featureType: 'poi.park', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2c2c2e' }] },
  { featureType: 'road', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#3a3a3c' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d1117' }] },
  { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#18181b' }] },
]

function computeRegion(spots: MappedSpot[]) {
  if (spots.length === 0) {
    return {
      latitude: 50.5503,
      longitude: 21.6571,
      latitudeDelta: 0.08,
      longitudeDelta: 0.08,
    }
  }
  const lats = spots.map((s) => s.lat)
  const lngs = spots.map((s) => s.lng)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max((maxLat - minLat) * 1.5, 0.02),
    longitudeDelta: Math.max((maxLng - minLng) * 1.5, 0.02),
  }
}

const SpotMarker = React.memo(function SpotMarker({
  spot,
  isSelected,
  onPress,
}: {
  spot: MappedSpot
  isSelected: boolean
  onPress: () => void
}) {
  return (
    <Marker
      coordinate={{ latitude: spot.lat, longitude: spot.lng }}
      onPress={onPress}
      tracksViewChanges={false}
    >
      {isSelected ? (
        <View style={styles.selectedMarker}>
          <Image source={spot.image} style={styles.markerImage} />
        </View>
      ) : (
        <View style={styles.unselectedDotOuter}>
          <View style={styles.unselectedDotInner} />
        </View>
      )}
    </Marker>
  )
})

export function MapScreenView() {
  const { latitude, longitude, isLoading, refreshLocation } = useLocation()
  const { category } = useSpotFilters()
  const insets = useSafeAreaInsets()
  const mapRef = useRef<MapView>(null)
  const pendingRecenter = useRef(false)
  const [spots, setSpots] = useState<MappedSpot[]>(FALLBACK_SPOTS)
  const [spotsLoading, setSpotsLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const filteredSpots = useMemo(() => spots.filter((spot) => !category || spot.category === category), [category, spots])
  const selectedSpot = selectedId ? filteredSpots.find((s) => s.id === selectedId) ?? null : null

  const initialRegion = useRef(
    latitude && longitude
      ? { latitude, longitude, latitudeDelta: 0.04, longitudeDelta: 0.04 }
      : computeRegion(spots),
  )

  useEffect(() => {
    if (latitude && longitude && pendingRecenter.current && mapRef.current) {
      pendingRecenter.current = false
      mapRef.current.animateToRegion({ latitude, longitude, latitudeDelta: 0.04, longitudeDelta: 0.04 }, 500)
    }
  }, [latitude, longitude])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const data = await fetchSpots(latitude, longitude)
        if (!cancelled) setSpots(data)
      } catch {
        // Keep the local fallback spots visible when the service is unavailable.
      } finally {
        if (!cancelled) setSpotsLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!selectedId || !mapRef.current) return
    const spot = filteredSpots.find((s) => s.id === selectedId)
    if (!spot) return

    mapRef.current.animateToRegion(
      {
        latitude: spot.lat,
        longitude: spot.lng,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      400,
    )
  }, [filteredSpots, selectedId])

  const handleRecenter = useCallback(async () => {
    pendingRecenter.current = true
    await refreshLocation()
  }, [refreshLocation])

  const handleMarkerPress = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? prev : id))
  }, [])

  if (isLoading) {
    return <View style={styles.container} />
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        customMapStyle={DARK_MAP_STYLE}
        initialRegion={initialRegion.current}
        showsUserLocation={true}
        showsMyLocationButton={false}
        mapPadding={{ top: insets.top + 60, bottom: selectedSpot ? 230 : 120, left: 10, right: 10 }}
      >
        {filteredSpots.map((spot) => (
          <SpotMarker
            key={spot.id}
            spot={spot}
            isSelected={spot.id === selectedId}
            onPress={() => handleMarkerPress(spot.id)}
          />
        ))}
      </MapView>

      <MapSearchBar spots={filteredSpots} onSpotPress={handleMarkerPress} />

      {spotsLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="small" color="#D4FF00" />
        </View>
      )}

      <TouchableOpacity style={styles.recenterButton} activeOpacity={0.6} onPress={handleRecenter}>
        <Locate size={18} color="#A0A0A0" />
      </TouchableOpacity>

      {selectedSpot && <SpotPreviewCard spot={selectedSpot} />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  unselectedDotOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(52, 211, 153, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unselectedDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#34D399',
  },
  selectedMarker: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    borderColor: '#FF2E93',
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  markerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  loadingOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -12,
    marginTop: -12,
    zIndex: 30,
  },
  recenterButton: {
    position: 'absolute',
    bottom: 215,
    right: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 30,
  },
})
