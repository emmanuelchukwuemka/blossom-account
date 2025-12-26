import API from "constants/BackendAPI";

const Favorites = {
  createFavorites: async ({productID, userID, actionType}) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/retailfavorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({product_id:productID,user_id:userID,action_type:actionType}),
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error creating favorites:", error);
      throw error;
    }
  },
  getFavorites: async ({userID})=>{
     try {
      const response = await fetch(`${API.BASE_URL}/api/retailfavorites/user/${userID}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
  
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error creating favorites:", error);
      throw error;
    }
  }
};


export default Favorites;

