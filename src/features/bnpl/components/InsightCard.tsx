type InsightCardProps = {
  body: string
  title: string
}

export function InsightCard({ body, title }: InsightCardProps) {
  return (
    <article className="insight-card">
      <span>i</span>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
    </article>
  )
}
