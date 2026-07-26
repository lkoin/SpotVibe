import React from 'react'
import {
  View,
  Text,
  StyleSheet,
} from 'react-native'
import { ChevronUp } from 'lucide-react-native'

export function VibesSheet() {
  return (
    <View style={styles.triggerHandle}>
      <View style={styles.handleBar} />
      <View style={styles.triggerTextRow}>
        <ChevronUp size={14} color="#FF2E93" />
        <Text style={styles.triggerText}>Vibes for Tonight</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  triggerHandle: {
    position: 'absolute',
    bottom: 95,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    zIndex: 25,
  },
  handleBar: {
    width: 48,
    height: 5,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  triggerTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  triggerText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
})
