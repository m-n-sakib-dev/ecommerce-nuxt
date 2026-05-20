<script setup>
/**
 * Nuxt 4 এ ref, computed, navigateTo এবং Stores অটো-ইম্পোর্ট হয়।
 * আপনার স্টোর ফাইলটি 'app/stores/favourite.js' এ থাকলে 'useFavouriteStore()' ব্যবহার করুন।
 */
const favourite = useFavouriteStore();

function removeFromFavourite(product) {
	favourite.removeFromFavourite(product);
}

// কার্টে অ্যাড করার ফাংশন (যদি আপনার স্টোরে থাকে)
function addToCart(product) {
	const cart = useCartStore();
	cart.addtocart({ ...product, count: 1 });
}
</script>

<template>
	<div class="">
		<div class="flex justify-between items-center">
			<h1 class="text-xl lg:text-3xl font-bold">❤️ Your Favourite</h1>
			<h3 class="text-primary cursor-pointer hover:text-green-700" @click="navigateTo('/products')">
				<i class="bi bi-chevron-left mr-3"></i>Continue Shopping
			</h3>
		</div>

		<!-- Empty Favourite View -->
		<div class="text-center mt-30" v-if="favourite.count === 0">
			<p class="text-[150px] text-red-500/20"><i class="bi bi-heart-fill"></i></p>
			<p class="text-xl font-medium">Your favourite is empty</p>
			<p class="text-textmuted mt-2">Looks like you haven't added anything to your favourite yet</p>
			<p class="mt-6">
				<button @click="navigateTo('/products')"
					class="px-6 py-2 rounded-lg shadow-lg hover:-translate-y-0.5 bg-primary text-white font-medium cursor-pointer transition duration-300">
					Browse Products
				</button>
			</p>
		</div>

		<!-- Favourite Items Grid -->
		<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 my-8" v-else>
			<div v-for="x in favourite.favourite" :key="x.id"
				class="rounded-xl shadow-lg group hover:shadow-2xl bg-bgsecondary h-90 relative transition duration-500 overflow-hidden">

				<!-- Remove Button -->
				<div class="absolute top-3 right-4 text-textmuted cursor-pointer hover:text-red-500 rounded-full bg-white px-2 py-1 shadow-sm z-10"
					@click="removeFromFavourite(x)">
					<i class="bi bi-x-lg"></i>
				</div>

				<!-- Image Section -->
				<div class="overflow-hidden h-[70%] bg-imagebg group-hover:bg-white cursor-pointer duration-300"
					@click="navigateTo(`/products/${x.id}`)">
					<img :src="x.image" :alt="x.title" class="w-full h-full object-contain group-hover:scale-110 duration-700 p-4">
				</div>

				<!-- Details Section -->
				<div class="px-4 py-2">
					<p class="flex-1 font-medium hover:text-primary cursor-pointer line-clamp-2 min-h-[2lh]"
						@click="navigateTo(`/products/${x.id}`)">
						{{ x.title }}
					</p>
					<div class="flex justify-between items-center pt-2">
						<p class="text-primary font-bold text-lg">${{ x.price }}</p>
						<button @click="addToCart(x)"
							class="text-sm px-4 py-1 bg-imagebg rounded-lg cursor-pointer hover:bg-primary/30 hover:text-green-800 duration-200">
							+ Add to Cart
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
