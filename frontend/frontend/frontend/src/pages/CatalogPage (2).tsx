import { useEffect, useState } from 'react'
import { fetchProperties, PropertyFilters as Filters } from '../api/properties'
import type { PropertyListItem } from '../types'
import PropertyCard from '../components/PropertyCard'
import PropertyFilters from '../components/PropertyFilters'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'

export default function CatalogPage() {
  const [filters, setFilters] = useState<Filters>({ page: 1 })
  const [results, setResults] = useState<PropertyListItem[]>([])
  const [count, setCount] = useState(0)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrevious, setHasPrevious] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("");

  const handleSearch = () => {
  setFilters((prev) => ({
    ...prev,
    search: search || undefined,
    page: 1,
  }));
};


  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    setError(null)

    fetchProperties(filters)
      .then((data) => {
        if (cancelled) return
        setResults(data.results)
        setCount(data.count)
        setHasNext(!!data.next)
        setHasPrevious(!!data.previous)
      })
      .catch(() => {
        if (!cancelled) setError('Не удалось загрузить объекты. Проверьте соединение с сервером.')
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [filters])

  return (
    <div className="catalog">
      <div className="catalog__hero">
        <p className="eyebrow">Kochmon · каталог</p>
        <h1>Недвижимость по всему Кыргызстану</h1>
        <p className="catalog__subtitle">
          {count > 0 ? `Найдено объектов: ${count}` : 'Квартиры, дома, участки и коммерческие помещения'}
        </p>

        <div className='search'
  onSubmit={(e) => {
    e.preventDefault();
    handleSearch();
  }}
>
  <input
    type="text"
    placeholder="Например, «уютная квартира»"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <button type="submit" className='but'>Поиск</button>
</div>
      </div>

      <div className="catalog__layout">
        <PropertyFilters value={filters} onChange={setFilters} />

        <section className="catalog__results">
          {isLoading && <Loader label="Ищем подходящие варианты…" />}
          {error && <p className="error-banner">{error}</p>}

          {!isLoading && !error && results.length === 0 && (
            <p className="empty-state">Ничего не найдено. Попробуйте изменить фильтры.</p>
          )}

          {!isLoading && !error && results.length > 0 && (
            <>
              <div className="catalog__grid">
                {results.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              <Pagination
                page={filters.page ?? 1}
                hasNext={hasNext}
                hasPrevious={hasPrevious}
                onChange={(page) => setFilters((f) => ({ ...f, page }))}
              />
            </>
          )}
        </section>
      </div>
    </div>
  )
}
