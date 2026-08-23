import { apiClient } from './client'
import type { Paginated, PropertyDetail, PropertyListItem } from '../types'

export interface PropertyFilters {
  search?: string
  property_type?: string
  region?: number
  city?: number
  district?: number
  condition?: string
  rooms?: number
  min_price?: number
  max_price?: number
  ordering?: 'price' | '-price'
  page?: number
}

// The exact filter field names depend on house_app/filters.py::PropertyListFilter,
// which wasn't provided. property_type, region, city, district, condition and
// rooms are guessed from Property's own fields; min_price/max_price assume a
// django-filter NumberFilter with those names (check filters.py and rename
// here if it differs, e.g. price_min/price_max).
export async function fetchProperties(
  filters: PropertyFilters = {},
): Promise<Paginated<PropertyListItem>> {
  const { data } = await apiClient.get<Paginated<PropertyListItem>>('/property/', {
    params: filters,
  })
  return data
}

export async function fetchProperty(id: number | string): Promise<PropertyDetail> {
  const { data } = await apiClient.get<PropertyDetail>(`/property/${id}/`)
  return data
}
