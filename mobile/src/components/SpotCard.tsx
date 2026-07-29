import React, { useCallback, useState } from 'react'
import {
  Alert,
  Image,
  Linking,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Heart, Navigation, Star } from 'lucide-react-native'
import { Spot } from '../data/mockSpots'
import { useFavorites } from '../context/favoritesContext'
import { useAuth } from '../context/authContext'
import { submitReview } from '../api/reviewsApi'
import { saveLocalReview } from '../lib/reviewHistory'

interface SpotCardProps {
  spot: Spot
}

export const SpotCard = React.memo(function SpotCard({ spot }: SpotCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const { userToken } = useAuth()
  const saved = isFavorite(spot.id)
  const [reviewVisible, setReviewVisible] = useState(false)
  const [selectedRating, setSelectedRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)
  const [displayRating, setDisplayRating] = useState(spot.rating)
  const [displayReviewsCount, setDisplayReviewsCount] = useState(spot.reviewsCount)

  const handleNavigate = useCallback(async () => {
    const lat = spot.lat
    const lng = spot.lng
    if (lat == null || lng == null) return

    const googleMapsWeb = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

    if (Platform.OS === 'ios') {
      const appleMaps = `maps://app?daddr=${lat},${lng}`
      const canOpen = await Linking.canOpenURL(appleMaps)
      await Linking.openURL(canOpen ? appleMaps : googleMapsWeb)
    } else {
      const googleNav = `google.navigation:q=${lat},${lng}`
      const canOpen = await Linking.canOpenURL(googleNav)
      await Linking.openURL(canOpen ? googleNav : googleMapsWeb)
    }
  }, [spot.lat, spot.lng])

  const saveReview = useCallback(async () => {
    if (!userToken || selectedRating === 0) return
    setSubmittingReview(true)
    try {
      const result = await submitReview(userToken, spot.id, selectedRating, comment)
      setDisplayRating(result.averageRating)
      setDisplayReviewsCount(result.reviewsCount)
      await saveLocalReview({ spotId: spot.id, spotName: spot.name, rating: selectedRating, comment: comment.trim(), updatedAt: new Date().toISOString() })
      setReviewVisible(false)
      setComment('')
      setSelectedRating(0)
    } catch (error) {
      // The dialog remains visible so the user can retry without losing their opinion.
      Alert.alert('Nie udało się zapisać', error instanceof Error ? error.message : 'Spróbuj ponownie później.')
    } finally {
      setSubmittingReview(false)
    }
  }, [comment, selectedRating, spot.id, userToken])

  return (
    <View style={styles.cardContainer}>
      <Image
        source={{ uri: spot.imageUrl }}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Dark Vignette Overlay */}
      <LinearGradient
        colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.95)']}
        locations={[0, 0.4, 1]}
        style={styles.gradientOverlay}
      />

      {/* Top Badges */}
      {/* <View style={styles.topBadgesRow}>
        <View style={styles.secretBadge}>
          <Text style={styles.secretBadgeText}>🔓 Secret Spot</Text>
        </View>

        <View style={styles.savedBadge}>
          <Text style={styles.savedBadgeText}>🔥 92 saved today</Text>
        </View>
      </View> */}

      {/* Bottom Content */}
      <View style={styles.bottomContent}>
        {/* Rating and Info */}
        <View style={styles.infoRow}>
          <View style={styles.ratingPill}>
            <Star size={14} color="#D4FF00" fill="#D4FF00" />
          <Text style={styles.ratingText}>{displayReviewsCount ? displayRating.toFixed(1) : '—'}</Text>
        </View>
          <Text style={styles.vibeText}>{spot.category}</Text>
          <Text style={styles.dotSeparator}>•</Text>
          <Text style={styles.distanceText}>{spot.distance ?? '—'}</Text>
          {displayReviewsCount ? <Text style={styles.reviewsCountText}>({displayReviewsCount})</Text> : null}
        </View>

        {/* Title and Description */}
        <Text style={styles.titleText}>{spot.name}</Text>
        <Text style={styles.descText}>{spot.description}</Text>

        {/* Action Row */}
        <View style={styles.actionRow}>
          {/* Save Button */}
          <TouchableOpacity
            style={[
              styles.saveButton,
              saved ? styles.saveButtonActive : styles.saveButtonIdle,
            ]}
            onPress={() => toggleFavorite(spot.id)}
            activeOpacity={0.8}
          >
            <Heart
              size={20}
              color={saved ? '#000000' : '#34D399'}
              fill={saved ? '#000000' : 'none'}
            />
            <Text
              style={[
                styles.saveButtonText,
                saved ? styles.saveTextActive : styles.saveTextIdle,
              ]}
            >
              {saved ? 'Saved' : 'Save'}
            </Text>
          </TouchableOpacity>

          {/* Navigate Button */}
          <TouchableOpacity
            style={styles.navigateButtonContainer}
            activeOpacity={0.8}
            onPress={handleNavigate}
          >
            <LinearGradient
              colors={['#FF2E93', '#7C3AED']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.navigateButtonGradient}
            >
              <Navigation size={20} color="#FFFFFF" fill="#FFFFFF" />
              <Text style={styles.navigateButtonText}>Navigate</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.reviewsButton} activeOpacity={0.8} onPress={() => setReviewVisible(true)} accessibilityLabel={`Oceń ${spot.name}`}>
            <Star size={22} color="#D4FF00" />
            <Text style={styles.reviewButtonText}>Oceń</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal transparent visible={reviewVisible} animationType="fade" onRequestClose={() => setReviewVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.reviewModal}>
            <Text style={styles.modalTitle}>Oceń miejsce</Text>
            <Text style={styles.modalSubtitle}>{spot.name}</Text>
            <View style={styles.starsRow}>{[1, 2, 3, 4, 5].map((rating) => <TouchableOpacity key={rating} onPress={() => setSelectedRating(rating)} accessibilityLabel={`${rating} gwiazdek`}><Star size={32} color="#D4FF00" fill={rating <= selectedRating ? '#D4FF00' : 'transparent'} /></TouchableOpacity>)}</View>
            <TextInput style={styles.reviewInput} value={comment} onChangeText={setComment} placeholder="Dodaj opinię (opcjonalnie)" placeholderTextColor="#777780" multiline maxLength={1000} />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setReviewVisible(false)}><Text style={styles.cancelText}>Anuluj</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.submitButton, (!selectedRating || submittingReview) && styles.submitButtonDisabled]} disabled={!selectedRating || submittingReview} onPress={saveReview}><Text style={styles.submitText}>{submittingReview ? 'Zapisuję…' : 'Zapisz'}</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
})

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    width: '100%',
    borderRadius: 36,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#09090B',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBadgesRow: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  secretBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderColor: 'rgba(212, 255, 0, 0.4)',
    borderWidth: 1,
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  secretBadgeText: {
    color: '#D4FF00',
    fontSize: 12,
    fontWeight: '700',
  },
  savedBadge: {
    backgroundColor: '#FF2E93',
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 5,
  },
  savedBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: 28,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  ratingText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  vibeText: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 13,
    fontWeight: '500',
  },
  dotSeparator: {
    color: 'rgba(255, 255, 255, 0.3)',
    fontSize: 14,
  },
  distanceText: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 13,
    fontWeight: '500',
  },
  reviewsCountText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 8,
    lineHeight: 34,
  },
  descText: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
    maxWidth: '92%',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  saveButton: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonIdle: {
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
    borderColor: 'rgba(52, 211, 153, 0.4)',
  },
  saveButtonActive: {
    backgroundColor: '#34D399',
    borderColor: '#34D399',
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  saveTextIdle: {
    color: '#34D399',
  },
  saveTextActive: {
    color: '#000000',
  },
  navigateButtonContainer: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 4,
  },
  navigateButtonGradient: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  navigateButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  reviewsButton: {
    width: 66,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  reviewButtonText: {
    color: '#D4FF00',
    fontSize: 10,
    fontWeight: '800',
  },
  modalBackdrop: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0,0,0,0.72)' },
  reviewModal: { backgroundColor: '#18181B', borderRadius: 24, padding: 20 },
  modalTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', textAlign: 'center' },
  modalSubtitle: { color: '#A1A1AA', fontSize: 13, textAlign: 'center', marginTop: 4 },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginVertical: 22 },
  reviewInput: { minHeight: 84, color: '#FFFFFF', backgroundColor: '#27272A', borderRadius: 12, padding: 12, textAlignVertical: 'top' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  cancelButton: { flex: 1, paddingVertical: 13, alignItems: 'center', borderRadius: 12, backgroundColor: '#27272A' },
  cancelText: { color: '#FFFFFF', fontWeight: '700' },
  submitButton: { flex: 1, paddingVertical: 13, alignItems: 'center', borderRadius: 12, backgroundColor: '#D4FF00' },
  submitButtonDisabled: { opacity: 0.45 },
  submitText: { color: '#09090B', fontWeight: '800' },
})
