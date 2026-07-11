interface Props {
  page: number
  hasNext: boolean
  hasPrevious: boolean
  onChange: (page: number) => void
}

export default function Pagination({ page, hasNext, hasPrevious, onChange }: Props) {
  if (!hasNext && !hasPrevious && page === 1) return null

  return (
    <div className="pagination">
      <button
        type="button"
        className="btn btn--ghost"
        disabled={!hasPrevious}
        onClick={() => onChange(page - 1)}
      >
        ← Назад
      </button>
      <span className="pagination__page">Страница {page}</span>
      <button type="button" className="btn btn--ghost" disabled={!hasNext} onClick={() => onChange(page + 1)}>
        Вперёд →
      </button>
    </div>
  )
}
