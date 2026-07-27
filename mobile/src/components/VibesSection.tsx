import React from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native'
import { ChevronRight } from 'lucide-react-native'

const VIBES = [
  {
    title: 'Night Viewpoints',
    count: '12 spots',
    img: require('../../assets/images/night-viewpoint.png'),
  },
  {
    title: 'Late Night Bites',
    count: '28 spots',
    img: require('../../assets/images/late-night-bites.png'),
  },
  {
    title: 'Hidden Bars',
    count: '9 spots',
    img: require('../../assets/images/hidden-bars.png'),
  },
]

export function VibesSection() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>Vibes for Tonight</Text>
          <Text style={styles.headerSubtitle}>Curated collections near you</Text>
        </View>

        <TouchableOpacity style={styles.seeAllButton} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>See all</Text>
          <ChevronRight size={14} color="#FF2E93" />
        </TouchableOpacity>
      </View>

      {/* Horizontal Cards Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {VIBES.map((vibe) => (
          <TouchableOpacity
            key={vibe.title}
            style={styles.vibeCard}
            activeOpacity={0.9}
          >
            <Image source={vibe.img} style={styles.vibeImage} />
            <View style={styles.vibeGradient} />
            <View style={styles.vibeTextContainer}>
              <Text style={styles.vibeTitle}>{vibe.title}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>{vibe.count}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 14,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    marginTop: 2,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    color: '#FF2E93',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    gap: 12,
    paddingRight: 16,
  },
  vibeCard: {
    width: 200,
    height: 160,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#18181B',
  },
  vibeImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  vibeGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  vibeTextContainer: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
  },
  vibeTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
    lineHeight: 20,
  },
  countBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  countBadgeText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
    fontWeight: '600',
  },
})
