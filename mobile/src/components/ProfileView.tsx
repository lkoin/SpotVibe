import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import {
  Bell,
  Camera,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  HardDrive,
  LogOut,
  MapPin,
  MessageCircle,
  Pencil,
  RotateCcw,
  Settings,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react-native'
import { useAuth } from '../context/authContext'
import { useFavorites } from '../context/favoritesContext'
import * as ImagePicker from 'expo-image-picker'
import { getProfile, updateProfile, uploadAvatar } from '../api/userApi'
import { BASE_URL } from '../api/config'
import { getLocalReviews, type LocalReview } from '../lib/reviewHistory'
import { useSpotFilters } from '../context/spotFiltersContext'

const PREFERENCES_KEY = '@spotvibe:preferences'
type Preferences = { gpsBatteryMode: boolean; notifNearby: boolean; notifNewSpots: boolean }

export function ProfileView() {
  const { logout, user, userToken, updateUser } = useAuth()
  const { toggleFavorite, favoriteIds } = useFavorites()
  const { clearFilters } = useSpotFilters()
  const [showAppPrefs, setShowAppPrefs] = useState(false)
  const [gpsBatteryMode, setGpsBatteryMode] = useState(false)
  const [notifNearby, setNotifNearby] = useState(true)
  const [notifNewSpots, setNotifNewSpots] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [editNickname, setEditNickname] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [displayName, setDisplayName] = useState('SpotVibe User')
  const [displayEmail, setDisplayEmail] = useState('')
  const [profileImageUri, setProfileImageUri] = useState<string | null>(null)
  const [reviewsCount, setReviewsCount] = useState(0)
  const [showReviews, setShowReviews] = useState(false)
  const [localReviews, setLocalReviews] = useState<LocalReview[]>([])
  const mounted = useRef(true)

  useEffect(() => {
    const restorePreferences = async () => {
      try {
        const stored = await AsyncStorage.getItem(PREFERENCES_KEY)
        if (!stored || !mounted.current) return
        const preferences = JSON.parse(stored) as Partial<Preferences>
        setGpsBatteryMode(Boolean(preferences.gpsBatteryMode))
        setNotifNearby(preferences.notifNearby ?? true)
        setNotifNewSpots(Boolean(preferences.notifNewSpots))
      } catch {
        // Keep the safe defaults if local preferences cannot be read.
      }
    }
    void restorePreferences()
    return () => { mounted.current = false }
  }, [])

  const savePreferences = useCallback((updates: Partial<Preferences>) => {
    const next = { gpsBatteryMode, notifNearby, notifNewSpots, ...updates }
    if ('gpsBatteryMode' in updates) setGpsBatteryMode(next.gpsBatteryMode)
    if ('notifNearby' in updates) setNotifNearby(next.notifNearby)
    if ('notifNewSpots' in updates) setNotifNewSpots(next.notifNewSpots)
    void AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(next)).catch(() => undefined)
  }, [gpsBatteryMode, notifNearby, notifNewSpots])

  useEffect(() => {
    if (!userToken) return
    getProfile(userToken)
      .then((profile) => {
        if (!mounted.current) return
        setDisplayName(profile.nickname ?? profile.username)
        setDisplayEmail(profile.email)
        setReviewsCount(profile.reviewsCount)
        if (profile.avatarUrl) {
          setProfileImageUri(`${BASE_URL}${profile.avatarUrl}`)
        }
      })
      .catch(() => {
        if (!mounted.current) return
        setDisplayName(user?.nickname ?? user?.username ?? 'SpotVibe User')
        setDisplayEmail(user?.email ?? '')
      })
  }, [userToken, user?.avatarUrl, user?.email, user?.nickname, user?.username])

  const pickImage = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera roll access is required to change your avatar.')
      return
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    })
    if (!result.canceled && result.assets[0] && userToken) {
      try {
        const profile = await uploadAvatar(userToken, result.assets[0].uri)
        if (!mounted.current) return
        setProfileImageUri(`${BASE_URL}${profile.avatarUrl}`)
        updateUser({ avatarUrl: profile.avatarUrl ?? undefined })
      } catch (e) {
        Alert.alert('Error', e instanceof Error ? e.message : 'Failed to upload avatar.')
      }
    }
  }, [updateUser, userToken])

  const openEditProfile = useCallback(() => {
    setEditNickname(displayName)
    setEditEmail(displayEmail)
    setShowEditProfile(true)
  }, [displayName, displayEmail])

  const openReviews = useCallback(() => {
    void getLocalReviews().then((reviews) => {
      if (mounted.current) {
        setLocalReviews(reviews)
        setShowReviews(true)
      }
    })
  }, [])

  const saveProfile = useCallback(async () => {
    if (!userToken) return
    try {
      const profile = await updateProfile(userToken, { nickname: editNickname, email: editEmail })
      setDisplayName(profile.nickname ?? profile.username)
      setDisplayEmail(profile.email)
      updateUser({ nickname: profile.nickname ?? undefined, email: profile.email })
      setShowEditProfile(false)
      Alert.alert('Saved', 'Profile updated successfully.')
    } catch {
      Alert.alert('Error', 'Failed to update profile.')
    }
  }, [userToken, editNickname, editEmail, updateUser])

  const openSystemSettings = useCallback(() => {
    Linking.openSettings()
  }, [])

  const clearCache = useCallback(() => {
    void AsyncStorage.multiRemove([
      '@spotvibe:city-name',
      '@spotvibe:user-location',
      '@spotvibe:spot-filters',
    ]).then(() => {
      clearFilters()
      Alert.alert('Pamięć podręczna wyczyszczona', 'Usunięto zapisaną lokalizację, nazwę miasta i filtry. Twoje konto oraz ulubione miejsca pozostały bez zmian.')
    }).catch(() => Alert.alert('Nie udało się wyczyścić pamięci podręcznej', 'Spróbuj ponownie.'))
  }, [clearFilters])

  const resetFavorites = useCallback(() => {
    Alert.alert(
      'Reset Favorites',
      'Are you sure you want to remove all saved spots?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
    favoriteIds.forEach((id) => toggleFavorite(id))
          },
        },
      ],
    )
  }, [favoriteIds, toggleFavorite])

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarGlowContainer}>
            <Image
              source={profileImageUri ? { uri: profileImageUri } : require('../../assets/images/avatar.png')}
              style={styles.avatarImage}
            />
          </View>

          <Text style={styles.userName}>{displayName}</Text>
          <Text style={styles.userHandle}>{displayEmail}</Text>

          <View style={styles.badgePill}>
            <Sparkles size={12} color="#D4FF00" />
            <Text style={styles.badgePillText}>Speakeasy Explorer</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{favoriteIds.size}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{reviewsCount}</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
        </View>

        {/* Wkrótce */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wkrótce</Text>
          <View style={styles.comingSoonCard}>
            <Text style={styles.comingSoonText}>
              Nowe funkcje już niedługo — bądź czujny!
            </Text>
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account & Settings</Text>

          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={openEditProfile}>
              <View style={styles.menuIconBox}>
                <Pencil size={18} color="#34D399" />
              </View>
              <Text style={styles.menuText}>Edit Profile</Text>
              <ChevronRight size={16} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={openReviews}>
              <View style={styles.menuIconBox}>
                <MessageCircle size={18} color="#7C3AED" />
              </View>
              <Text style={styles.menuText}>Reviews & Ratings</Text>
              <ChevronRight size={16} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => setShowAppPrefs((p) => !p)}
            >
              <View style={styles.menuIconBox}>
                <Settings size={18} color="#D4FF00" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuText}>App Preferences</Text>
                <Text style={styles.menuSubtext}>Notifications, privacy, and more</Text>
              </View>
              {showAppPrefs ? (
                <ChevronDown size={16} color="rgba(255,255,255,0.4)" />
              ) : (
                <ChevronRight size={16} color="rgba(255,255,255,0.4)" />
              )}
            </TouchableOpacity>

            {showAppPrefs && (
              <View style={styles.prefsContainer}>
                {/* Lokalizacja i Prywatność */}
                <View style={styles.prefsSection}>
                  <View style={styles.prefsSectionHeader}>
                    <MapPin size={16} color="#34D399" />
                    <Text style={styles.prefsSectionTitle}>Lokalizacja i Prywatność</Text>
                  </View>

                  <View style={styles.prefsRow}>
                    <Text style={styles.prefsLabel}>Status GPS</Text>
                    <View style={styles.gpsStatusRow}>
                      <View style={styles.gpsDot} />
                      <Text style={styles.gpsStatusText}>Active</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.openSettingsBtn} onPress={openSystemSettings}>
                    <ExternalLink size={14} color="#D4FF00" />
                    <Text style={styles.openSettingsText}>Otwórz Ustawienia Systemowe</Text>
                  </TouchableOpacity>

                  <View style={styles.prefsRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.prefsLabel}>Tryb oszczędzania baterii</Text>
                      <Text style={styles.prefsSubtext}>Odświeżaj pozycję tylko gdy aplikacja jest otwarta</Text>
                    </View>
                    <TouchableOpacity
                      style={[styles.toggle, gpsBatteryMode && styles.toggleActive]}
                      onPress={() => savePreferences({ gpsBatteryMode: !gpsBatteryMode })}
                    >
                      <View style={[styles.toggleThumb, gpsBatteryMode && styles.toggleThumbActive]} />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Powiadomienia */}
                <View style={styles.prefsSection}>
                  <View style={styles.prefsSectionHeader}>
                    <Bell size={16} color="#FF2E93" />
                    <Text style={styles.prefsSectionTitle}>Powiadomienia</Text>
                  </View>

                  <View style={styles.prefsRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.prefsLabel}>Ciekawe miejsca w pobliżu</Text>
                      <Text style={styles.prefsSubtext}>Gdy znajdziesz się blisko wysoko ocenianego spota</Text>
                    </View>
                    <TouchableOpacity
                      style={[styles.toggle, notifNearby && styles.toggleActive]}
                      onPress={() => savePreferences({ notifNearby: !notifNearby })}
                    >
                      <View style={[styles.toggleThumb, notifNearby && styles.toggleThumbActive]} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.prefsRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.prefsLabel}>Nowe miejsca w okolicy</Text>
                      <Text style={styles.prefsSubtext}>Gdy w wybranym mieście pojawi się nowy spot</Text>
                    </View>
                    <TouchableOpacity
                      style={[styles.toggle, notifNewSpots && styles.toggleActive]}
                      onPress={() => savePreferences({ notifNewSpots: !notifNewSpots })}
                    >
                      <View style={[styles.toggleThumb, notifNewSpots && styles.toggleThumbActive]} />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Zarządzanie Danymi */}
                <View style={styles.prefsSection}>
                  <View style={styles.prefsSectionHeader}>
                    <HardDrive size={16} color="#7C3AED" />
                    <Text style={styles.prefsSectionTitle}>Zarządzanie Danymi</Text>
                  </View>

                  <TouchableOpacity style={styles.prefsActionRow} onPress={clearCache}>
                    <Trash2 size={16} color="rgba(255,255,255,0.6)" />
                    <Text style={styles.prefsActionText}>Wyczyść pamięć podręczną</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.prefsActionRow} onPress={resetFavorites}>
                    <RotateCcw size={16} color="#EF4444" />
                    <Text style={[styles.prefsActionText, { color: '#EF4444' }]}>Reset Ulubionych</Text>
                  </TouchableOpacity>

                  <View style={styles.prefsRow}>
                    <Text style={styles.prefsLabel}>Zajęte miejsce</Text>
                    <Text style={styles.storageValue}>1.2 MB</Text>
                  </View>
                </View>
              </View>
            )}

            <TouchableOpacity
              style={[styles.menuItem, { borderBottomWidth: 0 }]}
              activeOpacity={0.7}
              onPress={logout}
            >
              <View style={styles.menuIconBox}>
                <LogOut size={18} color="#EF4444" />
              </View>
              <Text style={[styles.menuText, { color: '#EF4444' }]}>
                Wyloguj się
              </Text>
              <ChevronRight size={16} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={showEditProfile} animationType="slide" transparent>
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setShowEditProfile(false)}>
                <X size={22} color="rgba(255,255,255,0.6)" />
              </TouchableOpacity>
            </View>

            {/* Avatar */}
            <TouchableOpacity style={styles.editAvatarSection} onPress={pickImage} activeOpacity={0.8}>
              <View style={[styles.avatarGlowContainer, { width: 80, height: 80, borderRadius: 40 }]}>
                <Image
                  source={profileImageUri ? { uri: profileImageUri } : require('../../assets/images/avatar.png')}
                  style={styles.avatarImage}
                />
              </View>
              <View style={styles.cameraBadge}>
                <Camera size={14} color="#FFFFFF" />
              </View>
            </TouchableOpacity>

            {/* Nickname */}
            <Text style={styles.editLabel}>Nickname</Text>
            <TextInput
              style={styles.editInput}
              value={editNickname}
              onChangeText={setEditNickname}
              placeholder="Your nickname"
              placeholderTextColor="rgba(255,255,255,0.3)"
            />

            {/* Email */}
            <Text style={styles.editLabel}>Email</Text>
            <TextInput
              style={styles.editInput}
              value={editEmail}
              onChangeText={setEditEmail}
              placeholder="your@email.com"
              placeholderTextColor="rgba(255,255,255,0.3)"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Actions */}
            <View style={styles.editActions}>
              <TouchableOpacity
                style={styles.editCancelBtn}
                onPress={() => setShowEditProfile(false)}
              >
                <Text style={styles.editCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.editSaveBtn} onPress={saveProfile}>
                <Text style={styles.editSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <Modal visible={showReviews} animationType="slide" transparent onRequestClose={() => setShowReviews(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Twoje oceny</Text>
              <TouchableOpacity onPress={() => setShowReviews(false)}><X size={22} color="rgba(255,255,255,0.6)" /></TouchableOpacity>
            </View>
            {localReviews.length ? localReviews.map((review) => <View key={review.spotId} style={styles.reviewHistoryItem}>
              <Text style={styles.reviewHistoryName}>{review.spotName}</Text>
              <Text style={styles.reviewHistoryRating}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</Text>
              {review.comment ? <Text style={styles.reviewHistoryComment}>{review.comment}</Text> : null}
            </View>) : <Text style={styles.emptyReviewsText}>Nie masz jeszcze lokalnie zapisanych ocen.</Text>}
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    paddingTop: 50,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarGlowContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: '#FF2E93',
    overflow: 'hidden',
    marginBottom: 14,
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
    elevation: 8,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
  },
  userHandle: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
    marginBottom: 10,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(212, 255, 0, 0.12)',
    borderColor: 'rgba(212, 255, 0, 0.4)',
    borderWidth: 1,
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgePillText: {
    color: '#D4FF00',
    fontSize: 11,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 18,
    marginBottom: 28,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  comingSoonCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 20,
    alignItems: 'center',
  },
  comingSoonText: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  menuContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    gap: 12,
  },
  menuIconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  menuSubtext: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 11,
    marginTop: 1,
  },
  prefsContainer: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    gap: 16,
  },
  prefsSection: {
    gap: 10,
  },
  prefsSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  prefsSectionTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  prefsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 24,
  },
  prefsLabel: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  prefsSubtext: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    marginTop: 1,
  },
  gpsStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  gpsDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  gpsStatusText: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '700',
  },
  openSettingsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 24,
    paddingVertical: 4,
  },
  openSettingsText: {
    color: '#D4FF00',
    fontSize: 12,
    fontWeight: '600',
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: '#34D399',
  },
  toggleThumb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  prefsActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingLeft: 24,
    paddingVertical: 6,
  },
  prefsActionText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  storageValue: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    paddingRight: 24,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalContent: {
    backgroundColor: '#1c1c1e',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  editAvatarSection: {
    alignItems: 'center',
    marginVertical: 12,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF2E93',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1c1c1e',
  },
  editLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  editInput: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  editCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
  },
  editCancelText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 15,
    fontWeight: '700',
  },
  editSaveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#D4FF00',
    alignItems: 'center',
  },
  editSaveText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '800',
  },
  reviewHistoryItem: { borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.07)', padding: 14, gap: 5 },
  reviewHistoryName: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  reviewHistoryRating: { color: '#D4FF00', fontSize: 16, letterSpacing: 2 },
  reviewHistoryComment: { color: 'rgba(255,255,255,0.62)', fontSize: 13, lineHeight: 18 },
  emptyReviewsText: { color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 20, textAlign: 'center', paddingVertical: 24 },
})
