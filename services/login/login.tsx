import API from "constants/BackendAPI";

const SignInService = {
  login: async (credentials: any) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });
    const json = await response.json();
    return json;
    } catch (error) {
      console.error("Error signing in account:", error);
      throw error;
    }
  },
   logout: async (credentials: any) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });
    //const json = await response.json();
    //return json;
    } catch (error) {
      console.error("Error signing in account:", error);
      throw error;
    }
  },
};

export default SignInService ;
