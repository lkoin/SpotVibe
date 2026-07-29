import React, { useState } from 'react'
import { ActivityIndicator, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useAuth } from '../context/authContext'

interface RegisterScreenProps {
  onLoginPress: () => void
}

type DocumentType = 'terms' | 'privacy' | null

export function RegisterScreen({ onLoginPress }: RegisterScreenProps) {
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [tosAccepted, setTosAccepted] = useState(false)
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [document, setDocument] = useState<DocumentType>(null)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const hasLetter = /[A-Za-z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasValidPassword = password.length >= 8 && hasLetter && hasNumber
  const passwordsMatch = password.length > 0 && password === confirmPassword
  const canRegister = Boolean(username.trim() && email.trim() && hasValidPassword && passwordsMatch && tosAccepted && privacyAccepted)

  const handleRegister = async () => {
    if (!canRegister) {
      if (!hasValidPassword) setError('Hasło musi mieć co najmniej 8 znaków oraz zawierać literę i cyfrę.')
      else if (!passwordsMatch) setError('Wpisane hasła nie są takie same.')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      await register({ username: username.trim(), email: email.trim(), password, tosAccepted, privacyAccepted })
    } catch (registerError) {
      setError(registerError instanceof Error ? registerError.message : 'Rejestracja nie powiodła się.')
    } finally {
      setSubmitting(false)
    }
  }

  const documentTitle = document === 'terms' ? 'Regulamin' : 'Polityka prywatności'
  const documentText = document === 'terms'
    ? 'Korzystając ze SpotVibe, zobowiązujesz się używać aplikacji zgodnie z prawem i szanować innych użytkowników.'
    : 'Przetwarzamy dane konta wyłącznie w celu świadczenia usługi. Masz prawo dostępu, sprostowania i usunięcia swoich danych zgodnie z RODO.'

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Załóż konto</Text>
      <Text style={styles.subtitle}>Dołącz do społeczności SpotVibe.</Text>

      <TextInput value={username} onChangeText={setUsername} placeholder="Nazwa użytkownika" placeholderTextColor="#777780" autoCapitalize="none" style={styles.input} />
      <TextInput value={email} onChangeText={setEmail} placeholder="E-mail" placeholderTextColor="#777780" autoCapitalize="none" keyboardType="email-address" style={styles.input} />
      <TextInput value={password} onChangeText={setPassword} placeholder="Hasło" placeholderTextColor="#777780" secureTextEntry autoComplete="new-password" style={styles.input} />
      <View style={styles.passwordHints}>
        <Text style={[styles.passwordHint, password.length >= 8 && styles.passwordHintValid]}>• co najmniej 8 znaków</Text>
        <Text style={[styles.passwordHint, hasLetter && hasNumber && styles.passwordHintValid]}>• przynajmniej jedna litera i jedna cyfra</Text>
      </View>
      <TextInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Powtórz hasło" placeholderTextColor="#777780" secureTextEntry autoComplete="new-password" style={styles.input} />
      {confirmPassword.length > 0 && !passwordsMatch ? <Text style={styles.passwordMismatch}>Hasła nie są takie same.</Text> : null}

      <ConsentRow checked={tosAccepted} onPress={() => setTosAccepted((value) => !value)} label="Akceptuję Regulamin (ToS)" onRead={() => setDocument('terms')} readLabel="Przeczytaj regulamin" />
      <ConsentRow checked={privacyAccepted} onPress={() => setPrivacyAccepted((value) => !value)} label="Akceptuję Politykę prywatności (RODO/GDPR)" onRead={() => setDocument('privacy')} readLabel="Przeczytaj politykę prywatności" />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={[styles.primaryButton, !canRegister && styles.disabledButton]} onPress={handleRegister} disabled={!canRegister || submitting}>
        {submitting ? <ActivityIndicator color="#09090B" /> : <Text style={styles.primaryText}>Utwórz konto</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={onLoginPress} disabled={submitting}>
        <Text style={styles.link}>Masz już konto? Zaloguj się</Text>
      </TouchableOpacity>

      <Modal visible={document !== null} animationType="slide" transparent onRequestClose={() => setDocument(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{documentTitle}</Text>
            <Text style={styles.modalText}>{documentText}</Text>
            <TouchableOpacity style={styles.primaryButton} onPress={() => setDocument(null)}>
              <Text style={styles.primaryText}>Zamknij</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  )
}

function ConsentRow({ checked, onPress, label, onRead, readLabel }: { checked: boolean; onPress: () => void; label: string; onRead: () => void; readLabel: string }) {
  return <View style={styles.consentContainer}>
    <TouchableOpacity style={styles.consentRow} onPress={onPress}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>{checked ? <Text style={styles.checkmark}>✓</Text> : null}</View>
      <Text style={styles.consentText}>{label}</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={onRead}><Text style={styles.readLink}>{readLabel}</Text></TouchableOpacity>
  </View>
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', backgroundColor: '#09090B', padding: 24 },
  title: { color: '#FFFFFF', fontSize: 32, fontWeight: '900', marginBottom: 8 },
  subtitle: { color: '#A1A1AA', fontSize: 16, marginBottom: 28 },
  input: { color: '#FFFFFF', backgroundColor: '#18181B', borderColor: '#303038', borderWidth: 1, borderRadius: 14, padding: 16, fontSize: 16, marginBottom: 12 },
  passwordHints: { marginTop: -4, marginBottom: 12, paddingHorizontal: 4, gap: 3 },
  passwordHint: { color: '#A1A1AA', fontSize: 12 },
  passwordHintValid: { color: '#34D399' },
  passwordMismatch: { color: '#F87171', fontSize: 12, marginTop: -6, marginBottom: 10, paddingHorizontal: 4 },
  consentContainer: { marginTop: 8, marginBottom: 8 },
  consentRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  checkbox: { width: 24, height: 24, borderWidth: 1, borderColor: '#71717A', borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: '#D4FF00', borderColor: '#D4FF00' },
  checkmark: { color: '#09090B', fontSize: 16, fontWeight: '900' },
  consentText: { flex: 1, color: '#FFFFFF', fontSize: 14, lineHeight: 20 },
  readLink: { color: '#D4FF00', fontSize: 13, fontWeight: '700', marginLeft: 34, marginTop: 4 },
  error: { color: '#F87171', marginTop: 12 },
  primaryButton: { height: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: '#D4FF00', borderRadius: 14, marginTop: 20 },
  disabledButton: { backgroundColor: '#55555C' },
  primaryText: { color: '#09090B', fontSize: 16, fontWeight: '800' },
  link: { color: '#D4FF00', textAlign: 'center', fontWeight: '700', marginTop: 22 },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.65)' },
  modalContent: { backgroundColor: '#18181B', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 36 },
  modalTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 16 },
  modalText: { color: '#D4D4D8', fontSize: 16, lineHeight: 24 },
})
