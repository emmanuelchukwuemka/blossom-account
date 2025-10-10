import API from "../../Constants/BackendAPI";

const MoreLikeService = {

  getMoreLikeProducts: async (subcategory_id) => {
    try {
      const url = `${API.BASE_URL}/api/morelike/${subcategory_id}`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const responseData = await response.json();
      return responseData.data;
    } catch (error) {
      console.error("Error fetching more-like products:", error);
      throw error;
    }
  },


  getProductImages: (product) => {
    if (!product || !Array.isArray(product.productMedia)) {
      return [];
    }

    return product.productMedia
      .filter((media) => media.type === "image" && media.url)
      .map((media) => media.url);
  },
};

export default MoreLikeService;
