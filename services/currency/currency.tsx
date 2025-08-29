import { Currency } from "types/currency";
import API from "constants/BackendAPI";

const API_BASE = API.BASE_URL; 


export const CurrencyService = {
  // Fetch all currencies from the structure server
  async getCurrency(): Promise<Currency[]> {
    const res = await fetch(`${API_BASE}/api/currency/`);
    if (!res.ok) {
      throw new Error(`Failed to fetch currencies: ${res.statusText}`);
    }
    const json = await res.json();
    return json.data;
  },

  // Fetch a single currency by ID
  async getCurrencyById(id: number): Promise<Currency> {
    const res = await fetch(`${API_BASE}/api/currency/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch currency with ID ${id}`);
    }
    return res.json();
  },
};
