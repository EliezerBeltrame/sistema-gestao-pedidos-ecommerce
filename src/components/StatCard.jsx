export default function StatCard({ icon, label, value, note }) {
  return <div className="stat-card"><div className="stat-icon"><i className={`bi ${icon}`} /></div><div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div></div>
}
