interface Props {
  value: number
  count?: number
}

export default function StarRating({ value, count }: Props) {
  const stars = [1, 2, 3, 4, 5]
  return (
    <div className="star-rating" aria-label={`Рейтинг ${value} из 5`}>
      <div className="star-rating__stars">
        {stars.map((s) => (
          <span key={s} className={s <= Math.round(value) ? 'is-filled' : ''}>
            ★
          </span>
        ))}
      </div>
      <span className="star-rating__value">{value.toFixed(1)}</span>
      {typeof count === 'number' && <span className="star-rating__count">({count})</span>}
    </div>
  )
}
