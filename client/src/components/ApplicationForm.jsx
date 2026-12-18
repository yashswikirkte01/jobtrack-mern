import { useState, useEffect } from "react";

const INITIAL_STATE = {
  company: "",
  role: "",
  status: "Applied",
  location: "Remote",
  jobUrl: "",
  appliedDate: new Date().toISOString().split("T")[0],
  notes: "",
};

const STATUSES = ["Applied", "OA / Assessment", "Interview", "Offer", "Rejected"];

export default function ApplicationForm({ onSubmit, editingApp, onCancelEdit }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingApp) {
      setFormData({
        company: editingApp.company || "",
        role: editingApp.role || "",
        status: editingApp.status || "Applied",
        location: editingApp.location || "Remote",
        jobUrl: editingApp.jobUrl || "",
        appliedDate: editingApp.appliedDate
          ? editingApp.appliedDate.split("T")[0]
          : new Date().toISOString().split("T")[0],
        notes: editingApp.notes || "",
      });
    } else {
      setFormData(INITIAL_STATE);
    }
    setError("");
  }, [editingApp]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.company.trim() || !formData.role.trim()) {
      setError("Company and Role are required.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
      if (!editingApp) setFormData(INITIAL_STATE);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="app-form" onSubmit={handleSubmit}>
      <h2>{editingApp ? "Edit Application" : "Add New Application"}</h2>
      {error && <div className="error-banner">{error}</div>}

      <div className="form-grid">
        <input
          name="company"
          placeholder="Company *"
          value={formData.company}
          onChange={handleChange}
          required
        />
        <input
          name="role"
          placeholder="Role (e.g. Software Engineer Intern) *"
          value={formData.role}
          onChange={handleChange}
          required
        />
        <select name="status" value={formData.status} onChange={handleChange}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input
          name="location"
          placeholder="Location (e.g. Remote, Pune)"
          value={formData.location}
          onChange={handleChange}
        />
        <input
          name="jobUrl"
          placeholder="Job URL (https://...)"
          value={formData.jobUrl}
          onChange={handleChange}
        />
        <input
          type="date"
          name="appliedDate"
          value={formData.appliedDate}
          onChange={handleChange}
        />
      </div>

      <textarea
        name="notes"
        placeholder="Notes (interview rounds, referral, tech stack...)"
        rows="2"
        value={formData.notes}
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : editingApp ? "Update Application" : "Add Application"}
        </button>
        {editingApp && (
          <button type="button" className="btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}