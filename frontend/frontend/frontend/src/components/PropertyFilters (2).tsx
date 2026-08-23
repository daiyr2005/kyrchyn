import { useEffect, useState } from 'react'
import { fetchCities, fetchRegions } from '../api/locations'
import type { City, Region } from '../types'
import { CONDITION_LABELS, PROPERTY_TYPE_LABELS } from '../types'
import type { PropertyFilters as Filters } from '../api/properties'

interface Props {
  value: Filters
  onChange: (next: Filters) => void
}

export default function PropertyFilters({ value, onChange }: Props) {
  const [regions, setRegions] = useState<Region[]>([])
  const [cities, setCities] = useState<City[]>([])

  // Local draft — edits here don't touch the parent's filters until
  // the person clicks "Применить фильтры".
  const [draft, setDraft] = useState<Filters>(value)

  // Whether the whole filters section is expanded.
  // Closed by default — only the toggle button shows until the user clicks it.
  const [isOpen, setIsOpen] = useState(false)

  // Keep the draft in sync if the parent resets/changes filters externally.
  useEffect(() => {
    setDraft(value)
  }, [value])

  useEffect(() => {
    fetchRegions().then(setRegions).catch(() => setRegions([]))
  }, [])

  useEffect(() => {
    fetchCities(draft.region).then(setCities).catch(() => setCities([]))
  }, [draft.region])

  function set<K extends keyof Filters>(key: K, val: Filters[K]) {
    setDraft((prev) => ({ ...prev, [key]: val }))
  }

  function applyFilters() {
    onChange({ ...draft, page: 1 })
  }

  function resetFilters() {
    const reset: Filters = { page: 1 }
    setDraft(reset)
    onChange(reset)
  }

  return (
    <aside className="filters">
      {!isOpen && (
        <button
          type="button"
          className="btn btn--primary btn--full"
          onClick={() => setIsOpen(true)}
        >
         фильтры
        </button>
      )}

      {isOpen && (
        <div className="filters__body">
      <button
        type="button"
        className="filters__toggle"
        onClick={() => setIsOpen(false)}
        aria-expanded={isOpen}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          marginBottom: '1rem',
        }}
      >
        <h2 className="filters__title">Поиск</h2>
        <span
          className="filters__chevron filters__chevron--open"
          aria-hidden="true"
          style={{
            transition: 'transform 0.2s ease',
            transform: 'rotate(180deg)',
            fontSize: '1.1em',
          }}
        >
          ▾
        </span>
      </button>

      

      <label className="field">
        <span>Тип недвижимости</span>
        <select
          value={draft.property_type ?? ''}
          onChange={(e) => set('property_type', e.target.value || undefined)}
        >
          <option value="">Любой</option>
          {Object.entries(PROPERTY_TYPE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Регион</span>
        <select
          value={draft.region ?? ''}
          onChange={(e) => {
            const region = e.target.value ? Number(e.target.value) : undefined
            setDraft((prev) => ({ ...prev, region, city: undefined }))
          }}
        >
          <option value="">Все регионы</option>
          {regions.map((r) => (
            <option key={r.id} value={r.id}>
              {r.region_name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Город</span>
        <select
          value={draft.city ?? ''}
          onChange={(e) => set('city', e.target.value ? Number(e.target.value) : undefined)}
          disabled={!cities.length}
        >
          <option value="">Все города</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.city_name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Состояние</span>
        <select
          value={draft.condition ?? ''}
          onChange={(e) => set('condition', e.target.value || undefined)}
        >
          <option value="">Любое</option>
          {Object.entries(CONDITION_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div className="field field--range">
        <span>Цена, сом</span>
        <div className="field__row">
          <input
            type="number"
            placeholder="От"
            min={0}
            value={draft.min_price ?? ''}
            onChange={(e) => set('min_price', e.target.value ? Number(e.target.value) : undefined)}
          />
          <input
            type="number"
            placeholder="До"
            min={0}
            value={draft.max_price ?? ''}
            onChange={(e) => set('max_price', e.target.value ? Number(e.target.value) : undefined)}
          />
        </div>
      </div>

      <label className="field">
        <span>Сортировка</span>
        <select
          value={draft.ordering ?? ''}
          onChange={(e) => set('ordering', (e.target.value || undefined) as Filters['ordering'])}
        >
          <option value="">По умолчанию</option>
          <option value="price">Сначала дешевле</option>
          <option value="-price">Сначала дороже</option>
        </select>
      </label>

      <button type="button" className="btn btn--primary btn--full" onClick={applyFilters}>
        Применить фильтры
      </button>

      <button type="button" className="btn btn--ghost btn--full" onClick={resetFilters}>
        Сбросить фильтры
      </button>
        </div>
      )}
    </aside>
  )
}