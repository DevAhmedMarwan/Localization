import { create } from 'zustand';
import axios from 'axios';

const useLanguageStore = create((set) => ({
    languages: [],
    loading: false,
    fetchLanguages: async () => {
        set({ loading: true });
        try {
            const response = await axios.get("https://maqadhina.com/api/languages")
            if (response.status === 200) {
                const productsArray = Array.isArray(response.data.data)
                    ? response.data.data
                    : [];

                set({ languages: productsArray, loading: false });
            } else {
                set({ languages: [], loading: false });
                console.warn("Response status not 200:", response.status);
            }
        } catch (error) {
            set({ error: error.message, loading: false });
            console.error("Error fetching products:", error);
        }
    }
}));

export default useLanguageStore;