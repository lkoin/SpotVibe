import React, { useState } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Heart, Star, Navigation, Trash2 } from 'lucide-react-native'
import { SPOTS } from '../lib/spots'

export function SavedView() {
  const [spotsList, setSpotsList] = useState(SPOTS.slice(0, 3))
  const [activeFilter, setActiveFilter] = useState('All')

  const removeSpot = (id: string) => {
    setSpotsList((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.headerTitle}>Saved Spots</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{spotsList.length}</Text>
          </View>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {['All', 'Secret Spots', 'Speakeasy', 'Viewpoints'].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.chip,
                activeFilter === filter && styles.chipActive,
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text
                style={[
                  styles.chipText,
                  activeFilter === filter && styles.chipTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Saved Spots List */}
      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {spotsList.map((spot) => (
          <View key={spot.id} style={styles.card}>
            <Image source={spot.image} style={styles.cardImage} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.85)']}
              style={styles.cardGradient}
            />

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeSpot(spot.id)}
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
                  <Text style={styles.distText}>• {spot.distance}</Text>
                </View>

                <TouchableOpacity style={styles.navButton}>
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
  filterScroll: {
    gap: 8,
  },
  chip: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 9999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  chipActive: {
    backgroundColor: '#FF2E93',
    borderColor: '#FF2E93',
  },
  chipText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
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
