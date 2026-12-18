const STATUSES = ["Applied", "OA / Assessment", "Interview", "Offer", "Rejected"];

export default function ApplicationCard({ app, onEdit, onDelete, onStatusChange }) {
  const formattedDate = new Date(app.appliedDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="app-card">
      <div className="card-header">
        <div>
          <h3>{app.role}</h3>
          <p className="company-meta">
            <strong>{app.company}</strong> · {app.location || "Remote"} · Applied {formattedDate}
          </p>
        </div>
        <select
          className={`status-badge status-${app.status.toLowerCase().replace(/[^a-z]/g, "")}`}
          value={app.status}
          onChange={(e) => onStatusChange(app._id, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {app.notes && <p className="card-notes">{app.notes}</p>}

      <div className="card-actions">
        {app.jobUrl && (
          <a href={app.jobUrl} target="_blank" rel="noreferrer" className="link-btn">
            View Job ↗
          </a>
        )}
        <div className="action-buttons">
          <button className="btn-small" onClick={() => onEdit(app)}>Edit</button>
          <button className="btn-small btn-danger" onClick={() => onDelete(app._id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}