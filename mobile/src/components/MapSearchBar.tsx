import React, { useMemo, useState } from 'react'
import { Image, Keyboard, ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { Search, SlidersHorizontal } from 'lucide-react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useSpotFilters } from '../context/spotFiltersContext'
import type { MappedSpot } from '../api/spotsApi'

interface MapSearchBarProps {
  spots: MappedSpot[]
  onSpotPress: (spotId: string) => void
}

export function MapSearchBar({ spots, onSpotPress }: MapSearchBarProps) {
  const insets = useSafeAreaInsets()
  const { query, setQuery, clearFilters } = useSpotFilters()
  const [focused, setFocused] = useState(false)
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    if (!normalizedQuery) return []
    return spots.filter((spot) => [spot.name, spot.category].some((value) => value.toLocaleLowerCase().includes(normalizedQuery))).slice(0, 5)
  }, [query, spots])

  const selectSpot = (spotId: string) => {
    Keyboard.dismiss()
    setQuery('')
    setFocused(false)
    onSpotPress(spotId)
  }
  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <View style={styles.searchPill}>
        <Search size={16} color="rgba(255, 255, 255, 0.5)" />
        <TextInput
          placeholder="Search secret bars, cafes, views..."
          placeholderTextColor="rgba(255, 255, 255, 0.4)"
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.filterButton} activeOpacity={0.8} onPress={() => query ? setQuery('') : clearFilters()} accessibilityLabel={focused || query ? 'Wyczyść wyszukiwanie' : 'Wyczyść filtry'}>
          <LinearGradient
            colors={['#FF2E93', '#7C3AED']}
            style={styles.filterGradient}
          >
            {focused || query ? <Text style={styles.clearText}>×</Text> : <SlidersHorizontal size={15} color="#FFFFFF" />}
          </LinearGradient>
        </TouchableOpacity>
      </View>
      {focused && query.trim() ? (
        <View style={styles.resultsPanel}>
          {results.length ? (
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} style={styles.resultsList}>
              {results.map((spot) => (
                <TouchableOpacity key={spot.id} style={styles.resultRow} onPress={() => selectSpot(spot.id)} activeOpacity={0.75}>
                  <Image source={spot.image} style={styles.resultImage} />
                  <View style={styles.resultTextWrap}>
                    <Text style={styles.resultName} numberOfLines={1}>{spot.name}</Text>
                    <Text style={styles.resultMeta} numberOfLines={1}>{spot.category}{spot.distance ? ` · ${spot.distance}` : ''}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : <Text style={styles.emptyText}>Nie znaleziono pasujących miejsc.</Text>}
        </View>
      ) : null}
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
  clearText: { color: '#FFFFFF', fontSize: 24, lineHeight: 25, fontWeight: '300' },
  resultsPanel: { marginTop: 8, maxHeight: 280, borderRadius: 20, overflow: 'hidden', backgroundColor: 'rgba(9,9,11,0.96)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  resultsList: { maxHeight: 280 },
  resultRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)' },
  resultImage: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#27272A' },
  resultTextWrap: { flex: 1 },
  resultName: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  resultMeta: { color: 'rgba(255,255,255,0.55)', fontSize: 12, marginTop: 4 },
  emptyText: { color: 'rgba(255,255,255,0.62)', fontSize: 13, textAlign: 'center', padding: 20 },
})
