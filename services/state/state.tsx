import { State } from "types/state";
import API from "constants/BackendAPI";


const API_BASE = API.BASE_URL; 


export const StateService = {
  // Fetch all states from the structure server
  async getStates(): Promise<State[]> {
    const res = await fetch(`${API_BASE}/api/state/`);
    if (!res.ok) {
      throw new Error(`Failed to fetch states: ${res.statusText}`);
    }
    const json = await res.json();
    return json.data;
  },

  // Fetch a single state by ID
  async getStateById(id: number): Promise<State> {
    const res = await fetch(`${API_BASE}/api/state/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch state with ID ${id}`);
    }
   const json = await res.json();
    return json.data;
  },

  // Fetch a single state by ID
  async getStateByCountryId(id: number): Promise<State> {
    const res = await fetch(`${API_BASE}/api/state/country/${id}`);
 
    if (!res.ok) {
      throw new Error(`Failed to fetch state with country ID ${id}`);
    }
   const json = await res.json();
    return json.data.states;
  },


};
