import React from 'react'
import { View, StyleSheet } from 'react-native'
import { TopBar } from './TopBar'
import { SpotCard } from './SpotCard'
import { VibesSheet } from './VibesSheet'

export function DiscoverView() {
  return (
    <View style={styles.container}>
      {/* Top Bar Header */}
      <TopBar />

      {/* Main Spot Card Container */}
      <View style={styles.cardWrapper}>
        <SpotCard />
      </View>

      {/* Expandable Vibes Sheet */}
      <VibesSheet />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    position: 'relative',
  },
  cardWrapper: {
    flex: 1,
    paddingTop: 110,
    paddingBottom: 95,
    paddingHorizontal: 12,
  },
})
