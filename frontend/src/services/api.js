import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// -------------------- Alerts ------------------------
export const fetchAlerts = () => API.get("/alerts");

// -------------------- User DNA ----------------------
export const fetchUserDNA = (id) => API.get(`/user/${id}/dna`);

// ✅ ADD THIS NEW ENDPOINT (needed by UserDNAPage.jsx)
export const fetchUserDNACode = (id) => API.get(`/user/${id}/dna_code`);

// -------------------- Analytics ----------------------
export const fetchAnalytics = () => API.get("/analytics");

// -------------------- Risk Scoring -------------------
export const scoreTransaction = (transactionData) =>
  API.post("/score_transaction", transactionData);

// -------------------- Health -------------------------
export const healthCheck = () => API.get("/health");
