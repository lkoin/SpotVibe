import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import { Locate } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SPOTS as FALLBACK_SPOTS } from '../lib/spots'
import { useLocation } from '../context/locationContext'
import { fetchSpots, type MappedSpot } from '../api/spotsApi'
import { MapSearchBar } from './MapSearchBar'
import { SpotPreviewCard } from './SpotPreviewCard'

const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#1c1c1e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1c1c1e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8e8e93' }] },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#aeaeb2' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#8e8e93' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#2c2c2e' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels',
    stylers: [{ visibility: 'simplified' }],
  },
  {
    featureType: 'poi.business',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'poi.medical',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'poi.government',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'poi.school',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'transit',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#3a3a3c' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#2c2c2e' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#48484a' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'road.arterial',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#0a0a0d' }],
  },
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

export function MapScreenView() {
  const { latitude, longitude, isLoading, refreshLocation } = useLocation()
  const insets = useSafeAreaInsets()
  const mapRef = useRef<MapView>(null)
  const pendingRecenter = useRef(false)
  const [spots, setSpots] = useState<MappedSpot[]>(FALLBACK_SPOTS)
  const [spotsLoading, setSpotsLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedSpot = selectedId ? spots.find((s) => s.id === selectedId) ?? null : null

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
        if (!cancelled) {
          setSpots(data)
        }
      } catch {
        if (!cancelled) {
          console.warn('Failed to fetch spots from API, using fallback data')
        }
      } finally {
        if (!cancelled) setSpotsLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const handleRecenter = useCallback(async () => {
    pendingRecenter.current = true
    await refreshLocation()
  }, [refreshLocation])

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
        mapPadding={{ top: insets.top + 60, bottom: 120, left: 10, right: 10 }}
      >
        {spots.map((spot) => {
          const isSelected = spot.id === selectedId
          return (
            <Marker
              key={spot.id}
              coordinate={{ latitude: spot.lat, longitude: spot.lng }}
              onPress={() => setSelectedId(spot.id)}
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
        })}
      </MapView>

      <MapSearchBar />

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
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  unselectedDotOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(52, 211, 153, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unselectedDotInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#34D399',
    shadowColor: '#34D399',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 4,
  },
  selectedMarker: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    borderColor: '#FF2E93',
    overflow: 'hidden',
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 6,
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
