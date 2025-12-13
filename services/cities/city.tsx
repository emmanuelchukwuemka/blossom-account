import { City } from "types/city";
import API from "constants/BackendAPI";

const API_BASE = API.BASE_URL;

export const CityService = {
  // Fetch all cities from the structure server
  async getCities(): Promise<City[]> {
    const res = await fetch(`${API_BASE}/api/city/`);
    if (!res.ok) {
      throw new Error(`Failed to fetch cities: ${res.statusText}`);
    }
    const json = await res.json();
    return json.data;
  },

  // Fetch a single city by ID
  async getCityById(id: number): Promise<City> {
    const res = await fetch(`${API_BASE}/api/city/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch city with ID ${id}`);
    }
    const json = await res.json();
    return json.data;
  },

    // Fetch a single city by ID
  async getCityByStateId(id: number): Promise<City> {
    const res = await fetch(`${API_BASE}/api/city/state/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch city with ID ${id}`);
    }
    const json = await res.json();
    return json.data.cities;
  },
};
