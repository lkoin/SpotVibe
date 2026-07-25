import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { DiscoverView } from './src/components/DiscoverView'
import { MapScreenView } from './src/components/MapView'
import { SavedView } from './src/components/SavedView'
import { ProfileView } from './src/components/ProfileView'
import { BottomNavbar, TabType } from './src/components/BottomNavbar'

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('discover')

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Screen Views */}
      <View style={styles.content}>
        {activeTab === 'discover' && <DiscoverView />}
        {activeTab === 'map' && <MapScreenView />}
        {activeTab === 'saved' && <SavedView />}
        {activeTab === 'profile' && <ProfileView />}
      </View>

      {/* Persistent Bottom Navbar */}
      <BottomNavbar activeTab={activeTab} onTabChange={setActiveTab} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  content: {
    flex: 1,
  },
})
