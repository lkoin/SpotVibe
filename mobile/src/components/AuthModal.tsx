import React, { useState } from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { BlurView } from 'expo-blur'
import { X } from 'lucide-react-native'
import { useAuth } from '../context/authContext'

interface AuthModalProps {
  isVisible: boolean
  onClose: () => void
}

export function AuthModal({ isVisible, onClose }: AuthModalProps) {
  const { login } = useAuth()
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSubmit = async () => {
    await login(email, password)
    setEmail('')
    setPassword('')
    setConfirmPassword('')
    onClose()
  }

  const switchMode = () => {
    setIsSignUp((current) => !current)
    setConfirmPassword('')
  }

  return (
    <Modal visible={isVisible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />
        <BlurView intensity={30} tint="dark" style={styles.modal}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>SPOTVIBE</Text>
              <Text style={styles.title}>{isSignUp ? 'Create account' : 'Welcome back'}</Text>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={onClose} activeOpacity={0.8}>
              <X size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>
            {isSignUp ? 'Join the community and save your favorite spots.' : 'Log in to access your saved spots.'}
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor="rgba(255,255,255,0.4)"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            style={styles.input}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="rgba(255,255,255,0.4)"
            secureTextEntry
            autoComplete={isSignUp ? 'new-password' : 'password'}
            style={styles.input}
          />
          {isSignUp && (
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              placeholderTextColor="rgba(255,255,255,0.4)"
              secureTextEntry
              autoComplete="new-password"
              style={styles.input}
            />
          )}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.85}>
            <Text style={styles.submitText}>{isSignUp ? 'Sign Up' : 'Log In'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.modeButton} onPress={switchMode} activeOpacity={0.8}>
            <Text style={styles.modeText}>
              {isSignUp ? 'Already have an account? ' : 'New to SpotVibe? '}
              <Text style={styles.modeAccent}>{isSignUp ? 'Log In' : 'Sign Up'}</Text>
            </Text>
          </TouchableOpacity>
        </BlurView>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(0, 0, 0, 0.68)' },
  modal: { overflow: 'hidden', borderRadius: 28, borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)', backgroundColor: 'rgba(9,9,11,0.92)', padding: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  eyebrow: { color: '#FF2E93', fontSize: 12, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: '800', marginTop: 5 },
  closeButton: { alignItems: 'center', justifyContent: 'center', width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.1)' },
  subtitle: { color: 'rgba(255,255,255,0.64)', fontSize: 14, lineHeight: 20, marginTop: 12, marginBottom: 22 },
  input: { height: 52, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)', backgroundColor: 'rgba(255,255,255,0.07)', color: '#FFFFFF', fontSize: 15, paddingHorizontal: 16, marginBottom: 12 },
  submitButton: { height: 54, borderRadius: 14, backgroundColor: '#FF2E93', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  modeButton: { alignSelf: 'center', paddingTop: 20, paddingBottom: 2 },
  modeText: { color: 'rgba(255,255,255,0.65)', fontSize: 14 },
  modeAccent: { color: '#FF2E93', fontWeight: '800' },
})
