// These types mirror house_app/models.py. Field names come from the model
// definitions you shared; if your (not-yet-seen) serializers.py renames or
// nests any of these, adjust the interfaces below to match.

export type Role = 'admin' | 'seller' | 'buyer'

export interface UserProfile {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  phone_number: string | null
  role: Role
}

export interface Region {
  id: number
  region_name: string
}

export interface City {
  id: number
  city_name: string
  region: number
}

export interface District {
  id: number
  district: string
  // NB: in models.py, District.city is a ForeignKey to Region (looks like a
  // bug — probably meant to point at City). Kept as-is to match the API.
  city: number
}

export type PropertyType = 'apartment' | 'house' | 'land' | 'commercial'
export type Condition = 'new' | 'good' | 'needs_repair'

export interface PropertyImage {
  id: number
  image: string
  property: number
}

export interface Review {
  id: number
  author: number | UserProfile
  seller: number | UserProfile
  property: number | null
  rating: number
  comment: string
}

export interface PropertyListItem {
  id: number
  title: string
  property_type: PropertyType
  region: number
  city: number
  district: number | null
  address: string
  area: string
  price: string
  rooms: number
  floor: number
  total_floors: number
  condition: Condition
  seller: number
  image?: string
  property_img?: PropertyImage[]
}

export interface PropertyDetail extends PropertyListItem {
  description: string
  documents: string | null
  reviews?: Review[]
  avg_rating?: number
  count_people?: number
}

export interface Paginated<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface LoginPayload {
  username: string
  password: string
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface RegisterPayload {
  username: string
  email: string
  password: string
  first_name?: string
  last_name?: string
  phone_number?: string
  role?: Role
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartment: 'Квартира',
  house: 'Дом',
  land: 'Участок',
  commercial: 'Коммерческая недвижимость',
}

export const CONDITION_LABELS: Record<Condition, string> = {
  new: 'Новое',
  good: 'Хорошее',
  needs_repair: 'Требует ремонта',
}