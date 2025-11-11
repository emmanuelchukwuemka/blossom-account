import API from "constants/BackendAPI";

const BrowsingHistoryService = {
  createHistory: async ({productID, userID, actionType}) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/browsehistory`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({product_id:productID,user_id:userID,action_type:actionType}),
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error creating browsing history:", error);
      throw error;
    }
  },
  getHistory: async ({userID})=>{
     try {
      const response = await fetch(`${API.BASE_URL}/api/browsehistory/user/${userID}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
  
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error creating browsing history:", error);
      throw error;
    }
  }
};


export default BrowsingHistoryService;

