import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native'
import { ChevronUp } from 'lucide-react-native'
import { VibesSection } from './VibesSection'

export function VibesSheet() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Collapsed Handle Trigger */}
      {!open && (
        <TouchableOpacity
          style={styles.triggerHandle}
          onPress={() => setOpen(true)}
          activeOpacity={0.8}
        >
          <View style={styles.handleBar} />
          <View style={styles.triggerTextRow}>
            <ChevronUp size={14} color="#FF2E93" />
            <Text style={styles.triggerText}>Vibes for Tonight</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Expanded Modal Drawer */}
      <Modal
        visible={open}
        transparent
        animationType="slide"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.drawerContent} onPress={(e) => e.stopPropagation()}>
            <TouchableOpacity
              style={styles.closeHandleArea}
              onPress={() => setOpen(false)}
              activeOpacity={0.7}
            >
              <View style={styles.handleBarInside} />
            </TouchableOpacity>

            <VibesSection />
          </Pressable>
        </Pressable>
      </Modal>
    </>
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  drawerContent: {
    backgroundColor: '#0D0D10',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 12,
  },
  closeHandleArea: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  handleBarInside: {
    width: 48,
    height: 5,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
})
