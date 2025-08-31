import API from "constants/BackendAPI";

const SignUpService = {
  createAccount: async (userData: any) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/user/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
    const json = await response.json();
    return json;
    } catch (error) {
      console.error("Error creating account:", error);
      throw error;
    }
  },
};

export default SignUpService;
