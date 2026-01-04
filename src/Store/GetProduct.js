import { create } from 'zustand';
import axios from 'axios';

export const useProduct = create((set) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async (lang = "en") => {
    set({ loading: true, error: null });

    try {
      const response = await axios.get(`https://maqadhina.com/api/products?lang=${lang}`);

      if (response.status === 200) {
        const productsArray = Array.isArray(response.data.data.products)
          ? response.data.data.products
          : [];

        set({ products: productsArray, loading: false });
      } else {
        set({ products: [], loading: false });
        console.warn("Response status not 200:", response.status);
      }

    } catch (error) {
      set({ error: error.message, loading: false });
      console.error("Error fetching products:", error);
    }
  }
}));
