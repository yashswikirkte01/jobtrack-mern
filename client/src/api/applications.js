import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/applications",
});

export const fetchApplications = (params) => API.get("/", { params });
export const createApplication = (data) => API.post("/", data);
export const updateApplication = (id, data) => API.put(`/${id}`, data);
export const deleteApplication = (id) => API.delete(`/${id}`);