import React, { useState } from 'react'
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native'
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps'
import { SPOTS, Spot } from '../lib/spots'
import { MapSearchBar } from './MapSearchBar'
import { SpotPreviewCard } from './SpotPreviewCard'

const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#09090b' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#09090b' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#74747b' }] },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9b9ba1' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#616168' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#121216' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#1a1a20' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#111115' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#272730' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#030304' }],
  },
]

export function MapScreenView() {
  const [selectedId, setSelectedId] = useState<string>(SPOTS[0].id)
  const selectedSpot = SPOTS.find((s) => s.id === selectedId) || SPOTS[0]

  return (
    <View style={styles.container}>
      {/* Native MapView */}
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        customMapStyle={DARK_MAP_STYLE}
        initialRegion={{
          latitude: 52.2319,
          longitude: 21.0067,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
      >
        {SPOTS.map((spot) => {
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

      {/* Floating Top Search Bar */}
      <MapSearchBar />

      {/* Floating Bottom Preview Card */}
      <SpotPreviewCard spot={selectedSpot} />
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
})
