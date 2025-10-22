import API from "constants/BackendAPI";

const ExchangeRateService = {
  getExchangeRates: async () => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/forex`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
    const json = await response.json();
    return json.data;
    } catch (error) {
      console.error("Error fetching exchange rates:", error);
      throw error;
    }
  },
};

export default ExchangeRateService;
