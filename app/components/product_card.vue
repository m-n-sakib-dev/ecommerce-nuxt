<script setup>

const cart = useCartStore();
const favourite = useFavouriteStore();

const props = defineProps({
	data: {
		type: Object,
		required: true,
	}
})

// Functions
const mainPrice = (price) => (price / 0.75).toFixed(2);

const floorRating = (x) => {
	const decimal = x - Math.floor(x);
	if (decimal > 0 && decimal < 0.5) return 'half';
	if (decimal >= 0.5) return 'full';
	return 'none';
};

const addToCart = (product) => {
	cart.addtocart({ ...product, count: 1 });
};

const toggleFavourite = (product) => {
	if (!favourite.isFavourite(product)) {
		favourite.addtofavourite(product);
	} else {
		favourite.removeFromFavourite(product);
	}
};


const goToDetails = () => {
	navigateTo(`/products/${props.data.id}`);
};
</script>

<template>
	<div class="bg-white rounded-2xl w-full h-110 shadow-xl hover:-translate-y-2 hover:shadow-2xl duration-700 transition group overflow-hidden relative">

		<!-- Discount Badge -->
		<div class="animate-pulse absolute bg-red-500 w-fit top-4 right-4 py-1 px-3 text-xs font-bold text-white rounded-xl z-10 -rotate-15 group-hover:rotate-none duration-300">
			25% OFF
		</div>

		<!-- Product Image -->
		<div class="overflow-hidden h-[60%] group-hover:bg-amber-50 cursor-pointer" @click="goToDetails">
			<img :src="data.image" :alt="data.title" class="w-full h-full object-contain group-hover:scale-110 duration-700 p-4">
		</div>

		<div class="p-5">
			<div class="flex gap-2">
				<p class="flex-1 font-bold hover:text-primary cursor-pointer line-clamp-2" @click="goToDetails">
					{{ data.title }}
				</p>
				<div class="text-right">
					<p class="text-primary font-bold text-lg">${{ data.price }}</p>
					<p class="text-textmuted text-sm line-through">${{ mainPrice(data.price) }}</p>
				</div>
			</div>

			<!-- Rating and Favourite -->
			<div class="flex justify-between text-sm text-[#facc15] mt-3">
				<p>
					<i v-for="n in Math.floor(data.rating.rate)" :key="`full-${n}`" class="bi bi-star-fill"></i>
					<i v-if="floorRating(data.rating.rate) === 'full'" class="bi bi-star-fill"></i>
					<i v-if="floorRating(data.rating.rate) === 'half'" class="bi bi-star-half"></i>
					<i v-for="n in Math.floor(5 - data.rating.rate)" :key="`empty-${n}`" class="bi bi-star"></i>
				</p>

				<i class="bi text-textmuted hover:text-red-400 cursor-pointer text-lg"
					:class="favourite.isFavourite(data) ? 'bi-heart-fill text-red-500' : 'bi-heart'"
					@click="toggleFavourite(data)">
				</i>
			</div>

			<!-- Add to Cart Button -->
			<button class="bg-black text-white w-full p-3 mt-4 rounded-xl cursor-pointer group-hover:bg-primary transition-colors duration-300"
				@click="addToCart(data)">
				<span class="inline-block group-hover:translate-x-1 duration-500 mr-1">Add to Cart</span>
				<span class="opacity-0 group-hover:opacity-100 duration-300"> +</span>
			</button>
		</div>
	</div>
</template>
