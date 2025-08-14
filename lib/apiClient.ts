import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiClient = axios.create({
  baseURL: BASE_URL,
});

// API functions for all SWAPI endpoints
export const filmsApi = {
  getAll: () => apiClient.get('/films'),
  getById: (id: string) => apiClient.get(`/films/${id}`),
};

export const peopleApi = {
  getAll: () => apiClient.get('/people'),
  getById: (id: string) => apiClient.get(`/people/${id}`),
};

export const planetsApi = {
  getAll: () => apiClient.get('/planets'),
  getById: (id: string) => apiClient.get(`/planets/${id}`),
};

export const speciesApi = {
  getAll: () => apiClient.get('/species'),
  getById: (id: string) => apiClient.get(`/species/${id}`),
};

export const starshipsApi = {
  getAll: () => apiClient.get('/starships'),
  getById: (id: string) => apiClient.get(`/starships/${id}`),
};

export const vehiclesApi = {
  getAll: () => apiClient.get('/vehicles'),
  getById: (id: string) => apiClient.get(`/vehicles/${id}`),
};
