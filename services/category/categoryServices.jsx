import API from "../../Constants/BackendAPI"

const CategoryService = {
  getMainCategories: async () => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/categories/maincategory`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },
   getCategories: async (id) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/categories/category/by-main/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },getSubCategoryByCategory: async (id) => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/categories/subcategory/category/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  }
};

export default CategoryService;

  
