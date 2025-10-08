import axios from "axios";

const API_BASE_URL = "http://localhost:3001";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNREFUSED") {
      console.error(
        "Backend server is not running. Please start the backend server."
      );
    } else if (error.response) {
      console.error("API Error:", error.response.data);
    } else {
      console.error("Network Error:", error.message);
    }
    return Promise.reject(error);
  }
);

// Teams API
export const teamsApi = {
  getAll: () => api.get("/teams"),
  getById: (id: string) => api.get(`/teams/${id}`),
  create: (data: any) => api.post("/teams", data),
  update: (id: string, data: any) => api.patch(`/teams/${id}`, data),
  delete: (id: string) => api.delete(`/teams/${id}`),
};

// Players API
export const playersApi = {
  getAll: () => api.get("/players"),
  getById: (id: string) => api.get(`/players/${id}`),
  getByTeam: (teamId: string) => api.get(`/players/team/${teamId}`),
  create: (data: any) => api.post("/players", data),
  update: (id: string, data: any) => api.patch(`/players/${id}`, data),
  delete: (id: string) => api.delete(`/players/${id}`),
};

// Venues API
export const venuesApi = {
  getAll: () => api.get("/venues"),
  getById: (id: string) => api.get(`/venues/${id}`),
  create: (data: any) => api.post("/venues", data),
  update: (id: string, data: any) => api.patch(`/venues/${id}`, data),
  delete: (id: string) => api.delete(`/venues/${id}`),
};

// Series API
export const seriesApi = {
  getAll: () => api.get("/series"),
  getById: (id: string) => api.get(`/series/${id}`),
  create: (data: any) => api.post("/series", data),
  update: (id: string, data: any) => api.patch(`/series/${id}`, data),
  delete: (id: string) => api.delete(`/series/${id}`),
};

// Matches API
export const matchesApi = {
  getAll: () => api.get("/matches"),
  getById: (id: string) => api.get(`/matches/${id}`),
  create: (data: any) => api.post("/matches", data),
  start: (id: string, data: any) => api.post(`/matches/${id}/start`, data),
  recordBall: (id: string, data: any) => api.post(`/matches/${id}/ball`, data),
  updatePlayers: (id: string, data: any) =>
    api.patch(`/matches/${id}/players`, data),
  resumeInnings: (id: string, data: any) =>
    api.post(`/matches/${id}/resume`, data),
  update: (id: string, data: any) => api.patch(`/matches/${id}`, data),
  delete: (id: string) => api.delete(`/matches/${id}`),
};

// Commentary API
export const commentaryApi = {
  getByMatch: (matchId: string) => api.get(`/commentary/${matchId}`),
};
