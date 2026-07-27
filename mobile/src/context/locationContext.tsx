import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import * as Location from 'expo-location'

const LOCATION_KEY = '@spotvibe:user-location'

interface CachedCoords {
  latitude: number
  longitude: number
}

interface LocationContextValue {
  latitude: number | null
  longitude: number | null
  isLoading: boolean
  refreshKey: number
  refreshLocation: () => Promise<void>
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined)

export function LocationProvider({ children }: { children: ReactNode }) {
  const [latitude, setLatitude] = useState<number | null>(null)
  const [longitude, setLongitude] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)
  const fetchedOnce = useRef(false)
  const mounted = useRef(true)

  const cacheAndSet = useCallback((lat: number, lng: number) => {
    if (mounted.current) {
      setLatitude(lat)
      setLongitude(lng)
    }
    void AsyncStorage.setItem(LOCATION_KEY, JSON.stringify({ latitude: lat, longitude: lng })).catch(() => undefined)
  }, [])

  const fetchLocation = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') return

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      })
      cacheAndSet(loc.coords.latitude, loc.coords.longitude)
    } catch {
      // silent
    }
  }, [cacheAndSet])

  useEffect(() => {
    const init = async () => {
      try {
        const stored = await AsyncStorage.getItem(LOCATION_KEY)
        if (stored) {
          const { latitude: lat, longitude: lng } = JSON.parse(stored) as CachedCoords
          if (mounted.current) {
            setLatitude(lat)
            setLongitude(lng)
          }
          fetchedOnce.current = true
        }
      } catch {
        // ignore parse errors
      } finally {
        if (mounted.current) setIsLoading(false)
      }
    }
    void init()
    return () => { mounted.current = false }
  }, [])

  useEffect(() => {
    if (!fetchedOnce.current) {
      fetchedOnce.current = true
      fetchLocation()
    }
  }, [fetchLocation])

  const refreshLocation = useCallback(async () => {
    await fetchLocation()
    if (mounted.current) setRefreshKey((k) => k + 1)
  }, [fetchLocation])

  const value = useMemo(
    () => ({ latitude, longitude, isLoading, refreshKey, refreshLocation }),
    [latitude, longitude, isLoading, refreshKey, refreshLocation],
  )

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
}

export function useLocation() {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider')
  }
  return context
}
