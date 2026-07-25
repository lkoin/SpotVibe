import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Compass, Map, Heart, User } from 'lucide-react-native'

export type TabType = 'discover' | 'map' | 'saved' | 'profile'

interface BottomNavbarProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

const ITEMS: { id: TabType; label: string; icon: any; badge?: number }[] = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'saved', label: 'Saved', icon: Heart, badge: 3 },
  { id: 'profile', label: 'Profile', icon: User },
]

export function BottomNavbar({ activeTab, onTabChange }: BottomNavbarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.navBarInner}>
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.navItem}
              onPress={() => onTabChange(item.id)}
              activeOpacity={0.8}
            >
              {isActive ? (
                <View style={styles.activeIconGlow}>
                  <LinearGradient
                    colors={['#FF2E93', '#7C3AED']}
                    style={styles.activeGradient}
                  >
                    <Icon size={20} color="#FFFFFF" />
                  </LinearGradient>
                </View>
              ) : (
                <View style={styles.inactiveIconBox}>
                  <Icon size={20} color="rgba(255, 255, 255, 0.45)" />
                  {item.badge ? (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  ) : null}
                </View>
              )}

              <Text
                style={[
                  styles.label,
                  isActive ? styles.labelActive : styles.labelInactive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 40,
  },
  navBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(9, 9, 11, 0.85)',
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  activeIconGlow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 6,
  },
  activeGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveIconBox: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#D4FF00',
    borderRadius: 9999,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#000000',
    fontSize: 9,
    fontWeight: '900',
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  labelInactive: {
    color: 'rgba(255, 255, 255, 0.4)',
  },
})
