import React, { useEffect, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { MapPin, ChevronDown } from 'lucide-react-native'
import * as Location from 'expo-location'
import { useAuth } from '../context/authContext'

export function TopBar() {
  const [cityName, setCityName] = useState('Warszawa')
  const { userToken } = useAuth()

  useEffect(() => {
    async function getUserCity() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== 'granted') return

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        })
        const place = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        })
        const detectedCity = place[0]?.city || place[0]?.subregion || place[0]?.district

        if (detectedCity) setCityName(detectedCity)
      } catch {
        // Keep the default city when location access is unavailable.
      }
    }

    getUserCity()
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.innerBar}>
        <Text style={styles.brandText}>SPOTVIBE</Text>

        <TouchableOpacity style={styles.locationButton} activeOpacity={0.8}>
          <MapPin size={14} color="#FF2E93" />
          <Text style={styles.locationText}>{cityName}</Text>
          <ChevronDown size={14} color="rgba(255, 255, 255, 0.5)" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.avatarButton, userToken && styles.avatarButtonActive]}
          activeOpacity={0.8}
        >
          <Image source={require('../../assets/images/avatar.png')} style={styles.avatarImage} />
          {userToken && <View style={styles.onlineIndicator} />}
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { position: 'absolute', top: 50, left: 16, right: 16, zIndex: 30 },
  innerBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'rgba(0, 0, 0, 0.55)', borderRadius: 9999, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.12)', paddingHorizontal: 16, paddingVertical: 10 },
  brandText: { fontSize: 18, fontWeight: '900', letterSpacing: -0.5, color: '#FF2E93' },
  locationButton: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 9999, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)', paddingHorizontal: 12, paddingVertical: 6 },
  locationText: { color: 'rgba(255, 255, 255, 0.9)', fontSize: 12, fontWeight: '600' },
  avatarButton: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: 'rgba(255, 46, 147, 0.7)', overflow: 'visible', shadowColor: '#FF2E93', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 8, elevation: 4 },
  avatarButtonActive: { borderColor: '#34D399' },
  avatarImage: { width: '100%', height: '100%', borderRadius: 16, resizeMode: 'cover' },
  onlineIndicator: { position: 'absolute', right: -1, bottom: -1, width: 11, height: 11, borderRadius: 6, backgroundColor: '#34D399', borderWidth: 2, borderColor: '#09090B' },
})
