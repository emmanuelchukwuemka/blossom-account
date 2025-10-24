import API from "../../constants/BackendAPI"

const AccountService = {
  profile: async (userID) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/user/profile`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
    const json = await response.json();
    return json;
    } catch (error) {
      console.error("Error getting profile of user:", error);
      throw error;
    }
  },
  getAddress: async (userID) => {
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
  }
};

export default AccountService;
