import { useState, useEffect, useCallback } from "react";
import {
  fetchApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./api/applications";
import StatsBar from "./components/StatsBar";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationCard from "./components/ApplicationCard";
import "./App.css";

const FILTER_STATUSES = ["All", "Applied", "OA / Assessment", "Interview", "Offer", "Rejected"];

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ total: 0, applied: 0, oa: 0, interview: 0, offer: 0, rejected: 0 });
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingApp, setEditingApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await fetchApplications({ status: statusFilter, search });
      setApplications(data.applications);
      setStats(data.stats);
    } catch {
      setError("Could not connect to the backend server. Make sure Express is running on port 5000.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const timer = setTimeout(loadData, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  const handleSave = async (formData) => {
    if (editingApp) {
      await updateApplication(editingApp._id, formData);
      setEditingApp(null);
    } else {
      await createApplication(formData);
    }
    loadData();
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateApplication(id, { status: newStatus });
      loadData();
    } catch {
      setError("Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await deleteApplication(id);
      if (editingApp?._id === id) setEditingApp(null);
      loadData();
    } catch {
      setError("Failed to delete application.");
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>JobTrack</h1>
        <p>Full-Stack MERN Job & Interview Application Tracker</p>
      </header>

      <StatsBar stats={stats} />

      <ApplicationForm
        onSubmit={handleSave}
        editingApp={editingApp}
        onCancelEdit={() => setEditingApp(null)}
      />

      <div className="controls">
        <input
          className="search-input"
          placeholder="Search by company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-pills">
          {FILTER_STATUSES.map((s) => (
            <button
              key={s}
              className={`pill ${statusFilter === s ? "active" : ""}`}
              onClick={() => setStatusFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <p className="empty-state">Loading applications...</p>
      ) : applications.length === 0 ? (
        <p className="empty-state">No applications found. Add one above to get started.</p>
      ) : (
        <div className="cards-list">
          {applications.map((app) => (
            <ApplicationCard
              key={app._id}
              app={app}
              onEdit={setEditingApp}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}