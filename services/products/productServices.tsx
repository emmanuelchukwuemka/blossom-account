import axios from "axios";
import API from "../../constants/BackendAPI";

// Define types for Product Media
export interface ProductMedia {
  id?: number;
  url: string;
  type: string;
  description?: string | null;
  metadata?: Record<string, unknown> | null;
}

// Define a Product type
export interface Product {
  id?: number;
  name?: string;
  price?: number;
  productMedia?: ProductMedia[];
}

const ProductService = {
  // Fetch all retailer products
  getRetailerProducts: async (): Promise<Product[]> => {
    try {
      const url = `${API.BASE_URL}/api/product/retailer`;
      //?includeMedia=true&includeOptions=false&includeVariants=false&includeMetadata=false

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const json = await response.json();
      return json as Product[];
    } catch (error) {
      console.error("Error fetching retailer products:", error);
      throw error;
    }
  },

  // Extract product image URLs
  getProductMedia: (product: Product): string[] => {
    if (!product || !Array.isArray(product.productMedia)) {
      return [];
    }

    return product.productMedia
      .filter((media) => media.type === "image" && !!media.url)
      .map((media) => media.url);
  },

  getRetailerProductById: async (id: number): Promise<Product[]> => {
    const url = `${API.BASE_URL}/api/product/${id}?domain=retailer&includeMedia=true&includeOptions=true&includeVariants=true`;

    console.log("id=>", id);

    const response = await axios.get(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 30000,
    });

    return response.data;
  },
};

export default ProductService;
