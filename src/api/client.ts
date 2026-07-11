import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import type { AuthTokens } from '../types'

const API_URL = import.meta.env.VITE_API_URL || 'http://13.53.41.8'
const LOCALE = import.meta.env.VITE_API_LOCALE || 'ru'

// house_app.urls is mounted inside i18n_patterns in the project urls.py,
// so every endpoint (except /media/ and /static/) sits behind a locale
// prefix, e.g. http://host/ru/property/
export const BASE_URL = `${API_URL}/${LOCALE}`

const ACCESS_KEY = 'kg_realty_access'
const REFRESH_KEY = 'kg_realty_refresh'

export const tokenStore = {
  getAccess: () => localStorage.getItem(ACCESS_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_KEY),
  set: (tokens: AuthTokens) => {
    localStorage.setItem(ACCESS_KEY, tokens.access)
    localStorage.setItem(REFRESH_KEY, tokens.refresh)
  },
  clear: () => {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
})

apiClient.interceptors.request.use((config) => {
  const access = tokenStore.getAccess()
  if (access && config.headers) {
    config.headers.Authorization = `Bearer ${access}`
  }
  return config
})

let refreshInFlight: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const refresh = tokenStore.getRefresh()
  if (!refresh) return null
  try {
    // api/token/refresh/ is also declared inside i18n_patterns in the
    // project urls.py, so it needs the locale prefix too.
    const { data } = await axios.post<{ access: string }>(
      `${BASE_URL}/api/token/refresh/`,
      { refresh },
    )
    localStorage.setItem(ACCESS_KEY, data.access)
    return data.access
  } catch {
    tokenStore.clear()
    return null
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined

    if (error.response?.status === 401 && original && !original._retry) {
      original._retry = true
      refreshInFlight = refreshInFlight ?? refreshAccessToken()
      const newAccess = await refreshInFlight
      refreshInFlight = null

      if (newAccess) {
        original.headers = original.headers ?? {}
        ;(original.headers as Record<string, string>).Authorization = `Bearer ${newAccess}`
        return apiClient(original)
      }
    }

    return Promise.reject(error)
  },
)
