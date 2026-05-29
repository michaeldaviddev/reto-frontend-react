type DetailGroupProps = {
  title: string
  lines: string[]
}

export function DetailGroup({ title, lines }: DetailGroupProps) {
  return (
    <div className="summary__detail-group">
      <h3 className="summary__detail-title">{title}</h3>
      {lines.map((line) => (
        <p key={line} className="summary__detail-text">
          {line}
        </p>
      ))}
    </div>
  )
}
