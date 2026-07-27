import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const FAVORITES_KEY = '@spotvibe_favorites'

interface FavoritesContextValue {
  favoriteIds: Set<string>
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set())
  const mounted = useRef(true)

  useEffect(() => {
    const restoreFavorites = async () => {
      try {
        const stored = await AsyncStorage.getItem(FAVORITES_KEY)
        if (stored && mounted.current) setFavoriteIds(new Set(JSON.parse(stored) as string[]))
      } catch {
        // A corrupt or unavailable cache should not prevent the app from loading.
      }
    }
    void restoreFavorites()
    return () => { mounted.current = false }
  }, [])

  const persist = useCallback((ids: Set<string>) => {
    void AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify([...ids])).catch(() => undefined)
  }, [])

  const isFavorite = useCallback((id: string) => favoriteIds.has(id), [favoriteIds])

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavoriteIds((prev) => {
        const next = new Set(prev)
        if (next.has(id)) {
          next.delete(id)
        } else {
          next.add(id)
        }
        persist(next)
        return next
      })
    },
    [persist],
  )

  const clearFavorites = useCallback(() => {
    setFavoriteIds(new Set())
    void AsyncStorage.removeItem(FAVORITES_KEY).catch(() => undefined)
  }, [])

  const value = useMemo(
    () => ({ favoriteIds, isFavorite, toggleFavorite, clearFavorites }),
    [favoriteIds, isFavorite, toggleFavorite, clearFavorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}
