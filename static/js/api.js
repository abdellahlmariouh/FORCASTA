// FORCASTA — API Client Layer
const API = {
  async post(url, data) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Erreur réseau" }));
      throw new Error(err.detail || "Erreur lors de la requête");
    }
    return res.json();
  },

  async get(url) {
    const res = await fetch(url);
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Erreur réseau" }));
      throw new Error(err.detail || "Erreur lors de la requête");
    }
    return res.json();
  },

  async put(url, data) {
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Erreur réseau" }));
      throw new Error(err.detail || "Erreur lors de la requête");
    }
    return res.json();
  },

  async delete(url) {
    const res = await fetch(url, { method: "DELETE" });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Erreur réseau" }));
      throw new Error(err.detail || "Erreur lors de la requête");
    }
    return res.json();
  },

  async upload(url, formData) {
    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Erreur réseau" }));
      throw new Error(err.detail || "Erreur lors du téléversement");
    }
    return res.json();
  },

  // System Health & Runtime Metadata
  getHealth: () => API.get("/api/health"),

  // Auth
  login: (username, password) => API.post("/api/auth/login", { username, password }),
  register: (username, password) => API.post("/api/auth/register", { username, password }),
  getUser: (userId) => API.get(`/api/auth/user/${userId}`),

  // Projects
  getProjects: (userId) => API.get(`/api/projects?user_id=${userId}`),
  createProject: (userId, name, description) => API.post("/api/projects", { user_id: userId, name, description }),
  deleteProject: (projectId) => API.delete(`/api/projects/${projectId}`),
  getProjectSummary: (projectId) => API.get(`/api/projects/${projectId}/summary`),

  // Module 1 : Data Ingestion
  uploadData: (projectId, file) => {
    const fd = new FormData();
    fd.append("file", file);
    return API.upload(`/api/projects/${projectId}/data/upload`, fd);
  },
  loadDemoData: (projectId) => API.post(`/api/projects/${projectId}/data/load-demo`, {}),
  getRawPreview: (projectId) => API.get(`/api/projects/${projectId}/data/raw-preview`),
  cleanData: (projectId, params) => API.post(`/api/projects/${projectId}/data/clean`, params),
  getCleanData: (projectId) => API.get(`/api/projects/${projectId}/data/clean`),

  // Module 2 : Feature Engineering
  generateFeatures: (projectId, params) => API.post(`/api/projects/${projectId}/features/generate`, params),
  getFeatures: (projectId) => API.get(`/api/projects/${projectId}/features`),

  // Module 3 : Historical Analysis
  getHistoricalAnalysis: (projectId) => API.get(`/api/projects/${projectId}/analysis/historical`),

  // Module 4 : Model Benchmark
  trainModels: (projectId) => API.post(`/api/projects/${projectId}/models/train`, {}),
  getModelResults: (projectId) => API.get(`/api/projects/${projectId}/models/results`),
  selectModel: (projectId, modelName) => API.post(`/api/projects/${projectId}/models/select`, { model_name: modelName }),

  // Module 5 : Forecast & Simulation
  generateForecast: (projectId, params) => API.post(`/api/projects/${projectId}/forecast/generate`, params),
  getForecast: (projectId) => API.get(`/api/projects/${projectId}/forecast`),

  // Module 6 : Insights & Export
  getInsights: (projectId) => API.get(`/api/projects/${projectId}/insights`),
  getExportCsvUrl: (projectId) => `/api/projects/${projectId}/export/csv`,
  getExportExcelUrl: (projectId) => `/api/projects/${projectId}/export/excel`,

  // Module 7 : Admin
  getAdminStats: (userId) => API.get(`/api/admin/stats?user_id=${userId}`),
  getAdminUsers: (userId) => API.get(`/api/admin/users?user_id=${userId}`),
  adminCreateUser: (userId, userData) => API.post(`/api/admin/users?user_id=${userId}`, userData),
  adminUpdateRole: (userId, targetId, role) => API.put(`/api/admin/users/${targetId}/role?user_id=${userId}`, { role }),
  adminUpdatePassword: (userId, targetId, password) => API.put(`/api/admin/users/${targetId}/password?user_id=${userId}`, { password }),
  adminDeleteUser: (userId, targetId) => API.delete(`/api/admin/users/${targetId}?user_id=${userId}`),
  getAdminProjects: (userId) => API.get(`/api/admin/projects?user_id=${userId}`),
  adminVacuum: (userId) => API.post(`/api/admin/vacuum?user_id=${userId}`, {}),
  getAdminBackupUrl: (userId) => `/api/admin/backup-db?user_id=${userId}`,
  getAdminTable: (userId, tableName) => API.get(`/api/admin/table/${tableName}?user_id=${userId}`),
};
