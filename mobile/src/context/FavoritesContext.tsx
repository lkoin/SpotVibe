import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const FAVORITES_KEY = '@spotvibe_favorites'

interface FavoritesContextValue {
  favoriteIds: Set<string>
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    AsyncStorage.getItem(FAVORITES_KEY).then((stored) => {
      if (stored) {
        try {
          setFavoriteIds(new Set(JSON.parse(stored) as string[]))
        } catch {
          // ignore
        }
      }
    })
  }, [])

  const persist = useCallback((ids: Set<string>) => {
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify([...ids]))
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

  const value = useMemo(() => ({ favoriteIds, isFavorite, toggleFavorite }), [favoriteIds, isFavorite, toggleFavorite])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}
