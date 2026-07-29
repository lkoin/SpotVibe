import React, { useState } from 'react'
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Check, ChevronUp, X } from 'lucide-react-native'
import { useSpotFilters } from '../context/spotFiltersContext'

const VIBES = ['Punkt Widokowy', 'Natura & Chill', 'Spacer & Historia', 'Kawiarnie & Jedzenie']

export function VibesSheet() {
  const [visible, setVisible] = useState(false)
  const { category, setCategory, clearFilters } = useSpotFilters()

  const chooseVibe = (value: string | null) => {
    setCategory(value)
    setVisible(false)
  }

  return (
    <>
      <TouchableOpacity style={styles.trigger} onPress={() => setVisible(true)} activeOpacity={0.8} accessibilityLabel="Wybierz klimat miejsc">
        <View style={styles.handleBar} />
        <View style={styles.triggerTextRow}>
          <ChevronUp size={14} color="#FF2E93" />
          <Text style={styles.triggerText}>{category ?? 'Vibes na dzisiaj'}</Text>
        </View>
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="slide" onRequestClose={() => setVisible(false)}>
        <View style={styles.backdrop}>
          <TouchableOpacity style={StyleSheet.absoluteFillObject} onPress={() => setVisible(false)} activeOpacity={1} />
          <View style={styles.sheet}>
            <View style={styles.header}>
              <View><Text style={styles.title}>Wybierz klimat</Text><Text style={styles.subtitle}>Filtr zostanie zapamiętany na tym urządzeniu.</Text></View>
              <TouchableOpacity style={styles.closeButton} onPress={() => setVisible(false)}><X size={18} color="#FFFFFF" /></TouchableOpacity>
            </View>
            <View style={styles.options}>
              <TouchableOpacity style={[styles.option, !category && styles.optionActive]} onPress={() => chooseVibe(null)}>
                <Text style={styles.optionText}>Wszystkie miejsca</Text>{!category && <Check size={18} color="#09090B" />}
              </TouchableOpacity>
              {VIBES.map((vibe) => <TouchableOpacity key={vibe} style={[styles.option, category === vibe && styles.optionActive]} onPress={() => chooseVibe(vibe)}>
                <Text style={styles.optionText}>{vibe}</Text>{category === vibe && <Check size={18} color="#09090B" />}
              </TouchableOpacity>)}
            </View>
            {category && <TouchableOpacity style={styles.resetButton} onPress={() => { clearFilters(); setVisible(false) }}><Text style={styles.resetText}>Wyczyść filtry</Text></TouchableOpacity>}
          </View>
        </View>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  trigger: { position: 'absolute', bottom: 95, left: 0, right: 0, alignItems: 'center', gap: 4, zIndex: 25, paddingVertical: 6 },
  handleBar: { width: 48, height: 5, borderRadius: 9999, backgroundColor: 'rgba(255,255,255,0.35)' },
  triggerTextRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  triggerText: { color: 'rgba(255,255,255,0.78)', fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.68)' },
  sheet: { backgroundColor: '#18181B', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 42, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, marginBottom: 20 },
  title: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  subtitle: { color: '#A1A1AA', fontSize: 12, marginTop: 4 },
  closeButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  options: { gap: 10 },
  option: { minHeight: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: '#27272A', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  optionActive: { backgroundColor: '#D4FF00', borderColor: '#D4FF00' },
  optionText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  resetButton: { alignSelf: 'center', paddingTop: 20 },
  resetText: { color: '#FF2E93', fontSize: 14, fontWeight: '800' },
})
