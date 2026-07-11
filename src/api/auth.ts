import { apiClient, tokenStore } from './client'
import type { AuthTokens, LoginPayload, RegisterPayload, UserProfile } from '../types'

export async function login(payload: LoginPayload): Promise<AuthTokens> {
  const { data } = await apiClient.post<AuthTokens>('/login/', payload)
  tokenStore.set(data)
  return data
}

export async function register(payload: RegisterPayload): Promise<UserProfile> {
  const { data } = await apiClient.post<UserProfile>('/register/', payload)
  return data
}

export async function logout(): Promise<void> {
  const refresh = tokenStore.getRefresh()
  try {
    if (refresh) {
      await apiClient.post('/logout/', { refresh })
    }
  } finally {
    tokenStore.clear()
  }
}
