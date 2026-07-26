import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Heart, Navigation, Star, Trash2 } from 'lucide-react-native'
import { useFavorites } from '../context/FavoritesContext'
import { useLocation } from '../context/locationContext'
import { API_BASE_URL } from '../api/config'
import { computeDistance, formatDistance } from '../api/spotsApi'

interface ApiSpot {
  id: number
  name: string
  description: string
  category: string
  address: string
  city: string
  latitude: number
  longitude: number
  imageUrl: string
  rating: number
}

interface SavedSpot {
  id: string
  name: string
  category: string
  description: string
  rating: number
  imageUrl: string
  lat: number
  lng: number
  distance?: string
}

export function SavedView() {
  const { favoriteIds, toggleFavorite } = useFavorites()
  const { latitude, longitude } = useLocation()
  const [allSpots, setAllSpots] = useState<SavedSpot[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/spots`)
        if (!res.ok) return
        const data: ApiSpot[] = await res.json()
        setAllSpots(
          data.map((s) => {
            let distance: string | undefined
            if (latitude != null && longitude != null) {
              distance = formatDistance(computeDistance(latitude, longitude, s.latitude, s.longitude))
            }
            return {
              id: String(s.id),
              name: s.name,
              category: s.category,
              description: s.description,
              rating: s.rating ?? 0,
              imageUrl: s.imageUrl,
              lat: s.latitude,
              lng: s.longitude,
              distance,
            }
          }),
        )
      } catch {
        // silent
      }
    }
    load()
  }, [latitude, longitude])

  const spotsList = useMemo(() => allSpots.filter((s) => favoriteIds.has(s.id)), [allSpots, favoriteIds])

  const handleNavigate = useCallback((lat: number, lng: number) => {
    const url = Platform.OS === 'ios'
      ? `maps://app?daddr=${lat},${lng}`
      : `google.navigation:q=${lat},${lng}`
    const fallback = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
    Linking.canOpenURL(url).then((ok) => Linking.openURL(ok ? url : fallback))
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.headerTitle}>Saved Spots</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{spotsList.length}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {spotsList.map((spot) => (
          <View key={spot.id} style={styles.card}>
            <Image source={{ uri: spot.imageUrl }} style={styles.cardImage} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.85)']}
              style={styles.cardGradient}
            />

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => toggleFavorite(spot.id)}
            >
              <Trash2 size={16} color="#FF2E93" />
            </TouchableOpacity>

            <View style={styles.cardContent}>
              <Text style={styles.categoryText}>{spot.category}</Text>
              <Text style={styles.nameText}>{spot.name}</Text>

              <View style={styles.bottomRow}>
                <View style={styles.ratingBox}>
                  <Star size={13} color="#D4FF00" fill="#D4FF00" />
                  <Text style={styles.ratingText}>{spot.rating}</Text>
                  {spot.distance && (
                    <>
                      <Text style={styles.distText}>•</Text>
                      <Text style={styles.distText}>{spot.distance}</Text>
                    </>
                  )}
                </View>

                <TouchableOpacity style={styles.navButton} onPress={() => handleNavigate(spot.lat, spot.lng)}>
                  <LinearGradient
                    colors={['#FF2E93', '#7C3AED']}
                    style={styles.navGradient}
                  >
                    <Navigation size={14} color="#FFFFFF" fill="#FFFFFF" />
                    <Text style={styles.navText}>Go</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {spotsList.length === 0 && (
          <View style={styles.emptyState}>
            <Heart size={48} color="rgba(255,255,255,0.2)" />
            <Text style={styles.emptyTitle}>No saved spots yet</Text>
            <Text style={styles.emptySubtitle}>
              Explore spots in Discover or Map view to save your favorite vibes!
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    paddingTop: 54,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  badge: {
    backgroundColor: '#D4FF00',
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  badgeText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '900',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
    gap: 16,
  },
  card: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#18181B',
  },
  cardImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardGradient: {
    ...StyleSheet.absoluteFill,
  },
  deleteButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  categoryText: {
    color: '#D4FF00',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  distText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
  },
  navButton: {
    borderRadius: 9999,
    overflow: 'hidden',
  },
  navGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  navText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    gap: 12,
    paddingHorizontal: 30,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  emptySubtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
})
