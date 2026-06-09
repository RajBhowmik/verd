const BASE = "/api";

function getToken() {
  return localStorage.getItem("verde_token");
}

export function setToken(token) {
  if (token) localStorage.setItem("verde_token", token);
  else localStorage.removeItem("verde_token");
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const t = getToken();
    if (t) headers.Authorization = `Bearer ${t}`;
  }
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text };
    }
  }
  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (${res.status})`);
  }
  return data;
}

// ── Auth
export const register = (payload) =>
  request("/auth/register", { method: "POST", body: payload });
export const login = (payload) =>
  request("/auth/login", { method: "POST", body: payload });
export const getMe = () => request("/auth/me", { auth: true });

// ── Brands
export const listBrands = () => request("/brands");
export const getBrand = (id) => request(`/brands/${id}`);
export const createBrand = (payload) =>
  request("/brands", { method: "POST", body: payload, auth: true });

// ── Products
export const listProducts = (params = {}) => {
  const q = new URLSearchParams();
  if (params.skinType) q.set("skinType", params.skinType);
  if (params.concern) q.set("concern", params.concern);
  const qs = q.toString();
  return request(`/products${qs ? `?${qs}` : ""}`);
};
export const getProduct = (id) => request(`/products/${id}`);

// ── Quiz
export const getQuizQuestions = () => request("/quiz/questions");
export const submitQuiz = (payload) =>
  request("/quiz/submit", { method: "POST", body: payload });

// ── Dashboard
export const getDashboard = () => request("/dashboard", { auth: true });

// ── Reports
export const listReports = () => request("/reports", { auth: true });
export const getReport = (id) => request(`/reports/${id}`, { auth: true });

// ── Pop-ups
export const listPopups = () => request("/popups");
export const registerForPopup = (id) =>
  request(`/popups/${id}/register`, { method: "POST", auth: true });
export const myRegistrations = () =>
  request("/popups/registrations/mine", { auth: true });

// ── Applications
export const submitApplication = (payload) =>
  request("/applications", { method: "POST", body: payload });