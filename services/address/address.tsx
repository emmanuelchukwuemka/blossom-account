import { City } from "types/city";
import API from "constants/BackendAPI";

const API_BASE = API.BASE_URL;

export const AddressService = {
 
   getAddress: async (userID:number) => {
      try {
        const response = await fetch(`${API.BASE_URL}/api/address/user/${userID}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
      const json = await response.json();
      return json;
      } catch (error) {
        console.error("Error getting user addresses:", error);
        throw error;
      }
    },
    createAddress: async (payload:any) => {
      try {
        const response = await fetch(`${API.BASE_URL}/api/address/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({user_id: payload.userID, address: payload.address, name: payload.name, label: payload.label, phone: payload.phone, postal_code: payload.postalCode, city: payload.city}),
        });
      const json = await response.json();
      return json;
      } catch (error) {
        console.error("Error getting user addresses:", error);
        throw error;
      }
    },
     setAsDefault: async ({id,userID}) => {
      try {
        const response = await fetch(`${API.BASE_URL}/api/address/default`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({address_id: id, user_id: userID}),
        });
      const json = await response.json();
      return json;
      } catch (error) {
        console.error("Error setting default user address:", error);
        throw error;
      }
    },
      deleteAddress: async (id: number) => {
    try {
      const response = await fetch(`${API_BASE}/api/address/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error deleting user address:", error);
      throw error;
    }
  },
  updateAddress: async (id: number, payload: any) => {
    try {
      const response = await fetch(`${API_BASE}/api/address/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: payload.name,
          address: payload.address,
          label: payload.label,
          phone: payload.phone,
          postal_code: payload.postalCode,
          city: payload.city,
        }),
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error updating user address:", error);
      throw error;
    }
  },

};
