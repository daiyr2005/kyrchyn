import { apiClient } from './client'
import type { City, District, Paginated, Region } from '../types'

function unwrap<T>(data: Paginated<T> | T[]): T[] {
  return Array.isArray(data) ? data : data.results
}

export async function fetchRegions(): Promise<Region[]> {
  const { data } = await apiClient.get<Paginated<Region> | Region[]>('/region/')
  return unwrap(data)
}

export async function fetchCities(regionId?: number): Promise<City[]> {
  const { data } = await apiClient.get<Paginated<City> | City[]>('/city/', {
    params: regionId ? { region: regionId } : undefined,
  })
  return unwrap(data)
}

export async function fetchDistricts(cityId?: number): Promise<District[]> {
  const { data } = await apiClient.get<Paginated<District> | District[]>('/district/', {
    params: cityId ? { city: cityId } : undefined,
  })
  return unwrap(data)
}
