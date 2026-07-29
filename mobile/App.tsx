import React, { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { DiscoverView } from './src/components/DiscoverView'
import { MapScreenView } from './src/components/MapView'
import { SavedView } from './src/components/SavedView'
import { ProfileView } from './src/components/ProfileView'
import { BottomNavbar, TabType } from './src/components/BottomNavbar'
import { AuthProvider, useAuth } from './src/context/authContext'
import { LocationProvider } from './src/context/locationContext'
import { FavoritesProvider } from './src/context/favoritesContext'
import { SpotFiltersProvider } from './src/context/spotFiltersContext'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { LoginScreen } from './src/screens/LoginScreen'
import { RegisterScreen } from './src/screens/RegisterScreen'

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <LocationProvider>
          <FavoritesProvider>
            <SpotFiltersProvider>
              <AppContent />
            </SpotFiltersProvider>
          </FavoritesProvider>
        </LocationProvider>
      </AuthProvider>
    </SafeAreaProvider>
  )
}

function AppContent() {
  const { isLoading, userToken } = useAuth()
  const [activeTab, setActiveTab] = useState<TabType>('discover')
  const [authScreen, setAuthScreen] = useState<'login' | 'register'>('login')

  useEffect(() => {
    if (!userToken) {
      setAuthScreen('login')
    }
  }, [userToken])

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D4FF00" />
      </View>
    )
  }

  if (!userToken) {
    return authScreen === 'login' ? (
      <LoginScreen onRegisterPress={() => setAuthScreen('register')} />
    ) : (
      <RegisterScreen onLoginPress={() => setAuthScreen('login')} />
    )
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Screen Views */}
      <View style={styles.content}>
        {activeTab === 'discover' && <DiscoverView onOpenProfile={() => setActiveTab('profile')} />}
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#09090B',
  },
})
