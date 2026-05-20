// app/stores/search.js
import { defineStore } from "pinia";

export const useSearchStore = defineStore("search", () => {
        const value = ref("");

        if (process.client) {
                watch(
                        value,
                        (newValue) => {
                                // console.log("Searching for:", newValue);
                        },
                        { deep: true },
                );
        }

        return {
                value,
        };
});
