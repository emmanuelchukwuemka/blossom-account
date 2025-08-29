import { Country } from "../../types/country";
import API from "constants/BackendAPI";

const API_BASE = API.BASE_URL; 


export const CountryService = {
  // Fetch all countries from the structure server
  async getCountries(): Promise<Country[]> {
    const res = await fetch(`${API_BASE}/api/country/`);
    if (!res.ok) {
      throw new Error(`Failed to fetch countries: ${res.statusText}`);
    }
    const json = await res.json();
    return json.data;
  },

  // Fetch a single country by ID
  async getCountryById(id: number): Promise<Country> {
    const res = await fetch(`${API_BASE}/api/country/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch country with ID ${id}`);
    }
   const json = await res.json();
    return json.data;
  },



};
