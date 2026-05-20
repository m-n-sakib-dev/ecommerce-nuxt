<script setup>
/**
 * Nuxt 4 এ ref, onMounted, useFetch, navigateTo এবং Stores অটো-ইম্পোর্ট হয়।
 * ফাইলের নাম [id].vue হওয়ায় আমরা route.params.id থেকে আইডি পাবো।
 */
const route = useRoute();
const productId = route.params.id;

const cart = useCartStore();
const favourite = useFavouriteStore();

// Nuxt useFetch ব্যবহার করলে SSR সাপোর্ট পাওয়া যায় এবং কোড অনেক ক্লিন হয়
const { data: product, pending: isLoading } = await useFetch(`https://fakestoreapi.com/products/${productId}`);

// Helper Functions
const isFavourite = (item) => favourite.isFavourite(item);

const addToCart = (item) => {
	cart.addtocart({ ...item, count: 1 });
};

const toggleFavourite = (item) => {
	if (!isFavourite(item)) favourite.addtofavourite(item);
	else favourite.removeFromFavourite(item);
};

const floorRating = (rate) => {
	const decimal = rate - Math.floor(rate);
	if (decimal > 0 && decimal < 0.5) return 'half';
	if (decimal >= 0.5) return 'full';
	return 'none';
};
</script>

<template>
	<div v-if="isLoading">
		<Loading />
	</div>

	<div v-else-if="product">
		<h3 class="text-primary cursor-pointer hover:text-green-700 w-fit" @click="navigateTo('/products')">
			<i class="bi bi-chevron-left mr-3"></i>Back to Products
		</h3>

		<div class="grid lg:grid-cols-2 gap-8 mt-8">
			<!-- Product Image -->
			<div class="">
				<div class="overflow-hidden bg-imagebg rounded-xl shadow-lg h-[60vh] group p-4">
					<img :src="product.image" :alt="product.title" class="w-full h-full object-contain group-hover:scale-102 duration-700">
				</div>
			</div>

			<!-- Product Info -->
			<div class="">
				<p class="text-xl lg:text-3xl font-bold">{{ product.title }}</p>

				<!-- Rating -->
				<p class="text-[#facc15] mt-3">
					<i v-for="n in Math.floor(product.rating.rate)" :key="`full-${n}`" class="bi bi-star-fill"></i>
					<i v-if="floorRating(product.rating.rate) === 'full'" class="bi bi-star-fill"></i>
					<i v-if="floorRating(product.rating.rate) === 'half'" class="bi bi-star-half"></i>
					<i v-for="n in Math.floor(5 - product.rating.rate)" :key="`empty-${n}`" class="bi bi-star"></i>
					<span class="text-textmuted ml-3">({{ product.rating.count }} reviews)</span>
				</p>

				<p class="text-xl lg:text-3xl text-primary font-bold my-8">
					${{ product.price }} <span class="text-textmuted text-sm font-normal">+ Free Shipping</span>
				</p>

				<p class="font-medium text-lg">Description</p>
				<p class="my-6">{{ product.description }}</p>

				<!-- Product Specs -->
				<div class="grid grid-cols-2 gap-6">
					<div>
						<p class="text-textmuted font-medium">Weight</p>
						<p>100g</p>
					</div>
					<div>
						<p class="text-textmuted font-medium">Dimensions</p>
						<p>10 * 5 * 5 cm</p>
					</div>
					<div>
						<p class="text-textmuted font-medium">Material</p>
						<p>Premium Quality</p>
					</div>
					<div>
						<p class="text-textmuted font-medium">SKU</p>
						<p>PRD-{{ product.id }}</p>
					</div>

					<button @click="addToCart(product)" class="bg-black text-white w-full p-3 mt-2 rounded-xl cursor-pointer hover:bg-primary font-medium duration-300">
						<i class="bi bi-cart3 mr-2"></i> Add to Cart
					</button>

					<button @click="toggleFavourite(product)" class="border-2 border-gray-400 text-gray-700 w-full p-3 mt-2 rounded-xl cursor-pointer hover:text-primary hover:border-primary font-medium duration-300">
						<i class="bi mr-2" :class="isFavourite(product) ? 'bi-heart-fill text-red-500' : 'bi-heart'"></i>
						Favourite
					</button>
				</div>

				<hr class="my-8 text-textmuted">
				<p class="text-sm text-textmuted font-medium">Share this product</p>
				<div class="flex gap-3 mt-3">
					<!-- Social Buttons (Same as before) -->
					<button class="w-10 h-10 rounded-full cursor-pointer bg-blue-100 text-blue-600 flex items-center justify-center"><i class="bi bi-facebook"></i></button>
					<button class="w-10 h-10 rounded-full cursor-pointer bg-blue-100 text-blue-400 flex items-center justify-center"><i class="bi bi-twitter"></i></button>
					<button class="w-10 h-10 rounded-full cursor-pointer bg-pink-100 text-pink-500 flex items-center justify-center"><i class="bi bi-instagram"></i></button>
				</div>
			</div>
		</div>
	</div>

	<div v-else class="text-center py-20">
		<p>Product not found.</p>
		<button @click="navigateTo('/products')" class="mt-4 text-primary underline">Go back</button>
	</div>
</template>
