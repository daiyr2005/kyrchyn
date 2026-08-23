export default function Loader({ label = 'Загрузка…' }: { label?: string }) {
  return (
    <div className="loader" role="status">
      <span className="loader__spinner" aria-hidden="true" />
      {label}
    </div>
  )
}
