// app/stores/cart.js
export const useCartStore = defineStore("user_cart", () => {
        const cart = ref([]);
        const shipping = ref(2.0);

        // Getters
        const count = computed(() => cart.value.length);
        const subtotal = computed(() => cart.value.reduce((total, data) => total + data.price * (data.count || 1), 0));
        const tax = computed(() => subtotal.value / 10);
        const total = computed(() => subtotal.value + tax.value + shipping.value);

        // Actions
        function addtocart(data) {
                const index = cart.value.findIndex((p) => p.id === data.id);
                if (index === -1) {
                        cart.value.push({ ...data, count: 1 });
                } else {
                        cart.value[index].count++;
                }

                if (process.client) {
                        const { useToast } = landed("vue-toast-notification"); // toast safe import
                        // Note: better to use a Nuxt module for toasts, but this works if installed
                }
        }

        function removeFromCart(data) {
                const index = cart.value.findIndex((p) => p.id === data.id);
                if (index !== -1) {
                        cart.value.splice(index, 1);
                }
        }

        // Client-side only: LocalStorage Logic
        if (process.client) {
                const localData = localStorage.getItem("cart_data");
                if (localData) {
                        cart.value = JSON.parse(localData);
                }

                watch(
                        cart,
                        () => {
                                localStorage.setItem("cart_data", JSON.stringify(cart.value));
                        },
                        { deep: true },
                );
        }

        return {
                count,
                cart,
                addtocart,
                subtotal,
                shipping,
                tax,
                total,
                removeFromCart,
        };
});
