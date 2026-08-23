import { apiClient } from './client'
import type { Paginated, Review } from '../types'

// NB: in views.py, 'review/' maps to ReviewAPIView (a RetrieveAPIView, which
// normally needs a pk) and 'review/<pk>/' maps to ReviewListAPIView (a
// ListAPIView, which normally doesn't take one). That looks swapped. This
// client calls the routes as named; if the backend errors out, swap the
// view classes in house_app/views.py so 'review/' lists and 'review/<pk>/'
// retrieves a single review.
export async function fetchReviews(sellerId?: number): Promise<Review[]> {
  const { data } = await apiClient.get<Paginated<Review> | Review[]>('/review/', {
    params: sellerId ? { seller: sellerId } : undefined,
  })
  return Array.isArray(data) ? data : data.results
}

export async function fetchReview(id: number | string): Promise<Review> {
  const { data } = await apiClient.get<Review>(`/review/${id}/`)
  return data
}
