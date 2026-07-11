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

  useEffect(() => {
    fetchRegions().then(setRegions).catch(() => setRegions([]))
  }, [])

  useEffect(() => {
    fetchCities(value.region).then(setCities).catch(() => setCities([]))
  }, [value.region])

  function set<K extends keyof Filters>(key: K, val: Filters[K]) {
    onChange({ ...value, [key]: val, page: 1 })
  }

  return (
    <aside className="filters">
      <h2 className="filters__title">Поиск</h2>

      <label className="field">
        <span>Название</span>
        <input
          type="text"
          placeholder="Например, «уютная квартира»"
          value={value.search ?? ''}
          onChange={(e) => set('search', e.target.value || undefined)}
        />
      </label>

      <label className="field">
        <span>Тип недвижимости</span>
        <select
          value={value.property_type ?? ''}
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
          value={value.region ?? ''}
          onChange={(e) => {
            const region = e.target.value ? Number(e.target.value) : undefined
            onChange({ ...value, region, city: undefined, page: 1 })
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
          value={value.city ?? ''}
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
          value={value.condition ?? ''}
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
            value={value.min_price ?? ''}
            onChange={(e) => set('min_price', e.target.value ? Number(e.target.value) : undefined)}
          />
          <input
            type="number"
            placeholder="До"
            min={0}
            value={value.max_price ?? ''}
            onChange={(e) => set('max_price', e.target.value ? Number(e.target.value) : undefined)}
          />
        </div>
      </div>

      <label className="field">
        <span>Сортировка</span>
        <select
          value={value.ordering ?? ''}
          onChange={(e) => set('ordering', (e.target.value || undefined) as Filters['ordering'])}
        >
          <option value="">По умолчанию</option>
          <option value="price">Сначала дешевле</option>
          <option value="-price">Сначала дороже</option>
        </select>
      </label>

      <button
        type="button"
        className="btn btn--ghost btn--full"
        onClick={() => onChange({ page: 1 })}
      >
        Сбросить фильтры
      </button>
    </aside>
  )
}
