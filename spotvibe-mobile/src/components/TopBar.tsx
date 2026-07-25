import React from 'react'
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'
import { MapPin, ChevronDown } from 'lucide-react-native'

export function TopBar() {
  return (
    <View style={styles.container}>
      <View style={styles.innerBar}>
        {/* Brand Logo */}
        <Text style={styles.brandText}>SPOTVIBE</Text>

        {/* Location Selector */}
        <TouchableOpacity style={styles.locationButton} activeOpacity={0.8}>
          <MapPin size={14} color="#FF2E93" />
          <Text style={styles.locationText}>Warszawa</Text>
          <ChevronDown size={14} color="rgba(255, 255, 255, 0.5)" />
        </TouchableOpacity>

        {/* User Profile Avatar */}
        <TouchableOpacity style={styles.avatarButton} activeOpacity={0.8}>
          <Image
            source={require('../../assets/images/avatar.png')}
            style={styles.avatarImage}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    zIndex: 30,
  },
  innerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  brandText: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.5,
    color: '#FF2E93',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  locationText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '600',
  },
  avatarButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255, 46, 147, 0.7)',
    overflow: 'hidden',
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
})
