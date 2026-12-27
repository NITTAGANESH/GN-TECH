export default function BarChart({ title, labels, series, format = String, onOpen }) {
  const max = Math.max(0, ...series.flatMap((s) => s.values))

  return (
    <div className="chart-card">
      <h3>
        <button type="button" className="chart-link" onClick={onOpen}>{title} →</button>
      </h3>
      {series.length > 1 && (
        <div className="chart-legend">
          {series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}</span>)}
        </div>
      )}
      {max === 0 ? (
        <p className="chart-empty">Nothing recorded yet.</p>
      ) : (
        <div className="bars">
          {labels.map((label, i) => (
            <div className="bar-group" key={label}>
              <div className="bar-set">
                {series.map((s) => (
                  <div className="bar-slot" key={s.name} title={`${label} ${s.name}: ${format(s.values[i])}`}>
                    {s.values[i] > 0 && series.length === 1 && <small>{format(s.values[i])}</small>}
                    <div className="bar" style={{ height: `${(s.values[i] / max) * 85}%`, background: s.color }} />
                  </div>
                ))}
              </div>
              <span>{label}</span>
              {series.length > 1 && (
                <em>{series.map((s) => <b key={s.name} style={{ color: s.color }}>{s.values[i] ? format(s.values[i]) : '·'}</b>)}</em>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
