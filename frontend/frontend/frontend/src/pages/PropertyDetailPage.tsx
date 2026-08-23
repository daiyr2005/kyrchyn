import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchProperty } from '../api/properties'
import { fetchReviews } from '../api/reviews'
import { BASE_URL } from '../api/client'
import type { PropertyDetail, Review } from '../types'
import { CONDITION_LABELS, PROPERTY_TYPE_LABELS } from '../types'
import Loader from '../components/Loader'
import StarRating from '../components/StarRating'

function resolveImage(url?: string): string | undefined {
  if (!url) return undefined
  return url.startsWith('http') ? url : `${BASE_URL.replace(/\/ru$|\/en$|\/ky$/, '')}${url}`
}

function formatPrice(price: string): string {
  const n = Number(price)
  if (Number.isNaN(n)) return price
  return new Intl.NumberFormat('ru-RU').format(n) + ' сом'
}

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [property, setProperty] = useState<PropertyDetail | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [activeImage, setActiveImage] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    setIsLoading(true)
    setError(null)

    fetchProperty(id)
      .then((data) => {
        if (cancelled) return
        setProperty(data)
        setActiveImage(0)
        return fetchReviews(data.seller).catch(() => [])
      })
      .then((r) => {
        if (!cancelled && r) setReviews(r)
      })
      .catch(() => {
        if (!cancelled) setError('Не удалось загрузить объект.')
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  if (isLoading) return <Loader label="Загружаем объект…" />
  if (error) return <p className="error-banner">{error}</p>
  if (!property) return <p className="empty-state">Объект не найден.</p>

  const images = property.property_img ?? []
  const cover = resolveImage(images[activeImage]?.image)

  return (
    <div className="property-detail">
      <Link to="/" className="back-link">
        ← Ко всем объектам
      </Link>

      <div className="property-detail__layout">
        <div className="property-detail__gallery">
          <div className="property-detail__main-image">
            {cover ? (
              <img src={cover} alt={property.title} />
            ) : (
              <div className="property-card__placeholder">
                <span>{PROPERTY_TYPE_LABELS[property.property_type]}</span>
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="property-detail__thumbs">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  className={idx === activeImage ? 'is-active' : ''}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={resolveImage(img.image)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="property-detail__info">
          <p className="eyebrow">{PROPERTY_TYPE_LABELS[property.property_type]}</p>
          <h1>{property.title}</h1>
          <p className="property-detail__address">{property.address}</p>
          <p className="property-detail__price">{formatPrice(property.price)}</p>

          <dl className="property-detail__specs">
            <div>
              <dt>Площадь</dt>
              <dd>{property.area} м²</dd>
            </div>
            <div>
              <dt>Комнат</dt>
              <dd>{property.rooms}</dd>
            </div>
            <div>
              <dt>Этаж</dt>
              <dd>
                {property.floor} из {property.total_floors}
              </dd>
            </div>
            <div>
              <dt>Состояние</dt>
              <dd>{CONDITION_LABELS[property.condition]}</dd>
            </div>
          </dl>

          {typeof property.avg_rating === 'number' && (
            <StarRating value={property.avg_rating} count={property.count_people} />
          )}

          <p className="property-detail__description">{property.description}</p>

          {property.documents && (
            <a className="btn btn--ghost" href={property.documents} target="_blank" rel="noreferrer">
              Открыть документы
            </a>
          )}
        </div>
      </div>

      <section className="reviews">
        <h2>Отзывы о продавце</h2>
        {reviews.length === 0 && <p className="empty-state">Пока нет отзывов.</p>}
        <ul className="reviews__list">
          {reviews.map((review) => (
            <li key={review.id} className="review-card">
              <StarRating value={review.rating} />
              <p>{review.comment}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
