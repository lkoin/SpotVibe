import React, { useState } from 'react'
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useAuth } from '../context/authContext'

interface LoginScreenProps {
  onRegisterPress: () => void
}

export function LoginScreen({ onRegisterPress }: LoginScreenProps) {
  const { login } = useAuth()
  const [emailOrUsername, setEmailOrUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleLogin = async () => {
    if (!emailOrUsername.trim() || !password) {
      setError('Wpisz e-mail lub nazwę użytkownika oraz hasło.')
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      await login(emailOrUsername.trim(), password)
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Logowanie nie powiodło się.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SpotVibe</Text>
      <Text style={styles.subtitle}>Odkrywaj miejsca z klimatem.</Text>

      <TextInput
        value={emailOrUsername}
        onChangeText={setEmailOrUsername}
        placeholder="E-mail lub nazwa użytkownika"
        placeholderTextColor="#777780"
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Hasło"
        placeholderTextColor="#777780"
        secureTextEntry
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={handleLogin} disabled={submitting}>
        {submitting ? <ActivityIndicator color="#09090B" /> : <Text style={styles.primaryText}>Zaloguj się</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={onRegisterPress} disabled={submitting}>
        <Text style={styles.link}>Nie masz konta? Zarejestruj się</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', backgroundColor: '#09090B', padding: 24 },
  title: { color: '#FFFFFF', fontSize: 36, fontWeight: '900', marginBottom: 8 },
  subtitle: { color: '#A1A1AA', fontSize: 16, marginBottom: 36 },
  input: { color: '#FFFFFF', backgroundColor: '#18181B', borderColor: '#303038', borderWidth: 1, borderRadius: 14, padding: 16, fontSize: 16, marginBottom: 12 },
  error: { color: '#F87171', marginBottom: 12 },
  primaryButton: { height: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: '#D4FF00', borderRadius: 14, marginTop: 8 },
  primaryText: { color: '#09090B', fontSize: 16, fontWeight: '800' },
  link: { color: '#D4FF00', textAlign: 'center', fontWeight: '700', marginTop: 24 },
})
