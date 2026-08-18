import { apiClient } from './client'
import type { Paginated, UserProfile } from '../types'

// UserProfileListAPIView filters get_queryset() to the logged-in user, so
// this effectively returns a one-item list representing "me".
export async function fetchMyProfile(): Promise<UserProfile | null> {
  const { data } = await apiClient.get<Paginated<UserProfile> | UserProfile[]>('/profile/')
  const list = Array.isArray(data) ? data : data.results
  return list[0] ?? null
}
