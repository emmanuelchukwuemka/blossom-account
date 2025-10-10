import API from "../../Constants/BackendAPI"

const CartService = {
  getCart: async (userID) => {
    try {
      console.log(userID)
      const response = await fetch(`${API.BASE_URL}/api/cart`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error fetching cart:", error);
      throw error;
    }
  },
  

};

export default CartService;

  
