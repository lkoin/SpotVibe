import { Platform } from 'react-native'

const HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost'

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? `http://${HOST}:8080`

export const API_BASE_URL = `${BASE_URL}/api`

export { BASE_URL }
