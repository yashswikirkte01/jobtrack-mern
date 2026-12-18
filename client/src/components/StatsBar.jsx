export default function StatsBar({ stats }) {
  const items = [
    { label: "Total", value: stats.total, color: "#1e293b" },
    { label: "Applied", value: stats.applied, color: "#2563eb" },
    { label: "OA / Assessment", value: stats.oa, color: "#7c3aed" },
    { label: "Interview", value: stats.interview, color: "#d97706" },
    { label: "Offer", value: stats.offer, color: "#16a34a" },
    { label: "Rejected", value: stats.rejected, color: "#dc2626" },
  ];

  return (
    <div className="stats-grid">
      {items.map((item) => (
        <div key={item.label} className="stat-card" style={{ borderTopColor: item.color }}>
          <span className="stat-value" style={{ color: item.color }}>
            {item.value}
          </span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}