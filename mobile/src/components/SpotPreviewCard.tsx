import React, { useCallback } from 'react'
import { Image, Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Heart, Navigation, Star } from 'lucide-react-native'
import type { Spot } from '../lib/spots'
import { useFavorites } from '../context/FavoritesContext'

export const SpotPreviewCard = React.memo(function SpotPreviewCard({ spot }: { spot: Spot }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorited = isFavorite(spot.id)

  const handleFavorite = useCallback(() => {
    toggleFavorite(spot.id)
  }, [spot.id, toggleFavorite])

  const handleNavigate = useCallback(async () => {
    const { lat, lng } = spot
    const googleMapsWeb = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

    if (Platform.OS === 'ios') {
      const appleMaps = `maps://app?daddr=${lat},${lng}`
      const canOpen = await Linking.canOpenURL(appleMaps)
      if (canOpen) {
        await Linking.openURL(appleMaps)
      } else {
        await Linking.openURL(googleMapsWeb)
      }
    } else {
      const googleNav = `google.navigation:q=${lat},${lng}`
      const canOpen = await Linking.canOpenURL(googleNav)
      if (canOpen) {
        await Linking.openURL(googleNav)
      } else {
        await Linking.openURL(googleMapsWeb)
      }
    }
  }, [spot.lat, spot.lng])

  if (!spot) return null

  return (
    <View style={styles.container}>
      <View style={styles.cardInner}>
        {/* Spot Thumbnail */}
        <View>
          <Image source={spot.image} style={styles.thumbnail} />
          <TouchableOpacity style={styles.favOverlay} onPress={handleFavorite} activeOpacity={0.7}>
            <Heart size={14} color={favorited ? '#FF2E93' : '#FFFFFF'} fill={favorited ? '#FF2E93' : 'none'} />
          </TouchableOpacity>
        </View>

        {/* Spot Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.categoryText}>{spot.category.toUpperCase()}</Text>
          <Text style={styles.nameText} numberOfLines={1}>
            {spot.name}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.ratingRow}>
              <Star size={13} color="#D4FF00" fill="#D4FF00" />
              <Text style={styles.ratingText}>{spot.rating}</Text>
            </View>
            <View style={styles.dot} />
            <Text style={styles.distanceText}>{spot.distance}</Text>
          </View>
        </View>

        {/* Circular Action Button */}
        <TouchableOpacity style={styles.navButton} activeOpacity={0.8} onPress={handleNavigate}>
          <LinearGradient
            colors={['#FF2E93', '#7C3AED']}
            style={styles.navGradient}
          >
            <Navigation size={18} color="#FFFFFF" fill="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  )
})

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 105,
    left: 16,
    right: 16,
    zIndex: 30,
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(9, 9, 11, 0.92)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 12,
    gap: 12,
  },
  thumbnail: {
    width: 72,
    height: 72,
    borderRadius: 16,
    resizeMode: 'cover',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  categoryText: {
    color: '#FF2E93',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  distanceText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
  },
  navButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    overflow: 'hidden',
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 4,
  },
  navGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favOverlay: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
