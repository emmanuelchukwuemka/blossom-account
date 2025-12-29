import API from "constants/BackendAPI";

const BuyAgainService = {


  addItem: async ({ productID, userID, actionType = "purchased" }) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/buyagain`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: productID,
          user_id: userID,
          action_type: actionType,
        }),
      });

      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error adding buy again item:", error);
      throw error;
    }
  },

  
  getItems: async ({userID}) => {
    console.log("Fetching Buy Again items for userID:", userID);
    try {
      const response = await fetch(
        `${API.BASE_URL}/api/buyagain/${userID}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error fetching buy again items:", error);
      throw error;
    }
  },


 // Remove product from Buy Again list

  removeItem: async ({ userID, productID }) => {
    try {
      const response = await fetch(
        `${API.BASE_URL}/api/buyagain/${userID}/${productID}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error removing buy again item:", error);
      throw error;
    }
  },
};

export default BuyAgainService;
