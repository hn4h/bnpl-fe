type MetricCardProps = {
  label: string
  value: string
}

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <article className="card metric-card">
      <p className="eyebrow">{label}</p>
      <strong>{value}</strong>
    </article>
  )
}
