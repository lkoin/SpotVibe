import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const FILTERS_KEY = '@spotvibe:spot-filters'

type SpotFiltersContextValue = {
  query: string
  category: string | null
  setQuery: (value: string) => void
  setCategory: (value: string | null) => void
  clearFilters: () => void
}

const SpotFiltersContext = createContext<SpotFiltersContextValue | undefined>(undefined)

export function SpotFiltersProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)

  useEffect(() => {
    void AsyncStorage.getItem(FILTERS_KEY)
      .then((stored) => {
        if (!stored) return
        const saved = JSON.parse(stored) as { category?: string }
        setCategory(saved.category ?? null)
      })
      .catch(() => undefined)
  }, [])

  const updateCategory = useCallback((value: string | null) => {
    setCategory(value)
    void AsyncStorage.setItem(FILTERS_KEY, JSON.stringify({ category: value })).catch(() => undefined)
  }, [])

  const clearFilters = useCallback(() => {
    setQuery('')
    updateCategory(null)
  }, [updateCategory])

  const value = useMemo(
    () => ({ query, category, setQuery, setCategory: updateCategory, clearFilters }),
    [category, clearFilters, query, updateCategory],
  )

  return <SpotFiltersContext.Provider value={value}>{children}</SpotFiltersContext.Provider>
}

export function useSpotFilters() {
  const context = useContext(SpotFiltersContext)
  if (!context) throw new Error('useSpotFilters must be used within a SpotFiltersProvider')
  return context
}
