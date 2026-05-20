<script setup>

const searchField = useSearchStore();
const selected_category = ref("all");


const { data: productList, pending: isLoading } = await useFetch('https://fakestoreapi.com/products', {
	transform: (products) => {
		return products;
	}
});

const categories = computed(() => {
	if (!productList.value) return [];
	const uniqueCategories = new Set(productList.value.map(p => p.category));
	return Array.from(uniqueCategories);
});
console.log(productList.value);

// Filter logic
const filteredProduct = computed(() => {
	if (!productList.value) return [];

	return productList.value.filter(product => {

		const query = searchField.value?.toLowerCase() || '';
		const matchesSearch = product.title?.toLowerCase().includes(query);
		const matchesCategory = selected_category.value === 'all' || product.category === selected_category.value;

		return matchesSearch && matchesCategory;
	});
});
</script>

<template>
	<div v-if="isLoading" class="flex justify-center items-center min-h-100">
		<Loading />
	</div>

	<div v-else>
		<div class="flex justify-center items-center gap-4 mb-8">
			<label for="product_category_selection" class="text-lg font-medium">Select A Category:</label>
			<select
				id="product_category_selection"
				v-model="selected_category"
				class="capitalize text-lg font-medium focus:outline-none focus:ring-2 rounded-lg focus:ring-primary focus:border-primary px-4 py-2 border-primary border cursor-pointer">
				<option value="all">All category</option>
				<option v-for="cat in categories" :key="cat" :value="cat">
					{{ cat }}
				</option>
			</select>
		</div>

		<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
			<ProductCard v-for="product in filteredProduct" :key="product.id" :data="product" />
		</div>
	</div>
</template>
