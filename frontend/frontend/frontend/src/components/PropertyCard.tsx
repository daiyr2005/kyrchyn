import { Link } from 'react-router-dom'
import type { PropertyListItem } from '../types'
import { PROPERTY_TYPE_LABELS } from '../types'
import { BASE_URL } from '../api/client'

function formatPrice(price: string): string {
  const n = Number(price)
  if (Number.isNaN(n)) return price
  return new Intl.NumberFormat('ru-RU').format(n) + ' сом'
}

function resolveImage(url?: string): string | undefined {
  if (!url) return undefined
  return url.startsWith('http') ? url : `${BASE_URL.replace(/\/ru$|\/en$|\/ky$/, '')}${url}`
}

export default function PropertyCard({ property }: { property: PropertyListItem }) {
  const cover = resolveImage(property.image)

  console.log(cover)

  return (
    <Link to={`/property/${property.id}`} className="property-card">
      <div className="property-card__media">
        {cover ? (
          <img src={cover} alt={property.title} loading="lazy" />
        ) : (
          <div className="property-card__placeholder" aria-hidden="true">
            <span>{PROPERTY_TYPE_LABELS[property.property_type]}</span>
          </div>
        )}
        <span className="property-card__type">{PROPERTY_TYPE_LABELS[property.property_type]}</span>
      </div>

      <div className="property-card__body">
        <p className="property-card__price">{formatPrice(property.price)}</p>
        <h3 className="property-card__title">{property.title}</h3>
        <p className="property-card__address">{property.address}</p>
        <ul className="property-card__stats">
          <li>{property.area} м²</li>
          <li>{property.rooms} комн.</li>
          <li>
            {property.floor}/{property.total_floors} эт.
          </li>
        </ul>
      </div>
    </Link>
  )
}