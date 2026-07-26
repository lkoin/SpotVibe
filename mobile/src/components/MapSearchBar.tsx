import React from 'react'
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { Search, SlidersHorizontal } from 'lucide-react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export function MapSearchBar() {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <View style={styles.searchPill}>
        <Search size={16} color="rgba(255, 255, 255, 0.5)" />
        <TextInput
          placeholder="Search secret bars, cafes, views..."
          placeholderTextColor="rgba(255, 255, 255, 0.4)"
          style={styles.input}
        />
        <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
          <LinearGradient
            colors={['#FF2E93', '#7C3AED']}
            style={styles.filterGradient}
          >
            <SlidersHorizontal size={15} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    zIndex: 10,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 10,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    paddingVertical: 4,
  },
  filterButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
  },
  filterGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
