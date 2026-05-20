<script setup>
const cart = useCartStore();
const favourite = useFavouriteStore();

const navMenuOpen = ref(true);
const userDropdownOpen = ref(false);

// Auth placeholder
const isLoggedIn = ref(true);
const user = ref({
	name: 'Sahed Hasan',
	image: 'https://readymadeui.com'
});

const nav_items = {
	Home: "/",
	Products: "/products",
	Cart: "/cart",
	Favourite: "/favourite"
};

function toggleNav() {
	navMenuOpen.value = !navMenuOpen.value;
}
</script>

<template>

	<div class="bg-topnavbar h-14 lg:h-16 flex justify-between lg:px-10 items-center w-full relative shadow-md">

		<!-- Left: Logo -->
		<div class="z-20 px-6 lg:px-0">
			<NuxtLink to="/" class="bg-linear-to-r from-primary to-blue-600 text-transparent bg-clip-text font-bold text-2xl lg:text-3xl tracking-tight">
				uBuy
			</NuxtLink>
		</div>

		<!-- Center: Navigation Menu -->
		<nav class="hidden lg:block absolute left-1/2 transform -translate-x-1/2">
			<ul class="flex gap-6 items-center">
				<li v-for="(path, name) in nav_items" :key="name">
					<NuxtLink :to="path" class="text-textmuted font-medium text-sm lg:text-base cursor-pointer relative hover:text-white group px-1 py-1 flex items-center gap-1 transition">
						{{ name }}
						<span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>

						<!-- Badges -->
						<span v-if="name === 'Cart' && cart.count > 0" class="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] text-white">
							{{ cart.count }}
						</span>
						<span v-if="name === 'Favourite' && favourite.count > 0" class="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] text-white">
							{{ favourite.count }}
						</span>
					</NuxtLink>
				</li>
			</ul>
		</nav>

		<!-- Right: User Section -->
		<div class="flex items-center gap-4 z-20 px-6 lg:px-0">
			<div v-if="isLoggedIn" class="relative">
				<button @click="userDropdownOpen = !userDropdownOpen" class="flex items-center gap-2 cursor-pointer focus:outline-none group">
					<!-- Image size কিছুটা কমানো হয়েছে -->
					<img :src="user.image" class="w-8 h-8 lg:w-9 lg:h-9 rounded-full border border-primary object-cover group-hover:opacity-80 transition" alt="User">
					<i class="bi bi-chevron-down text-white text-[10px] hidden lg:block transition" :class="{ 'rotate-180': userDropdownOpen }"></i>
				</button>

				<!-- Dropdown Menu -->
				<div v-if="userDropdownOpen"
					class="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-xl py-1 z-50 border border-gray-100 overflow-hidden">
					<div class="px-4 py-2 border-b border-gray-50">
						<p class="text-xs font-bold text-gray-800 truncate">{{ user.name }}</p>
					</div>
					<button @click="navigateTo('/settings'); userDropdownOpen = false" class="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2">
						<i class="bi bi-gear"></i> Settings
					</button>
					<button @click="userDropdownOpen = false" class="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 border-t border-gray-50">
						<i class="bi bi-box-arrow-right"></i> Logout
					</button>
				</div>
			</div>

			<!-- Mobile Menu Toggle -->
			<i class="bi bi-list lg:hidden cursor-pointer text-primary text-2xl" @click="toggleNav"></i>
		</div>

		<!-- Mobile Drawer Update (Top spacing fixed) -->
		<div v-if="!navMenuOpen" class="lg:hidden absolute top-14 left-0 w-full bg-topnavbar border-t border-gray-800 z-40 px-8 py-4 shadow-2xl">
			<ul class="flex flex-col gap-4">
				<li v-for="(path, name) in nav_items" :key="name">
					<NuxtLink :to="path" @click="navMenuOpen = true" class="text-textmuted font-medium flex justify-between items-center py-1">
						{{ name }}
						<span v-if="(name === 'Cart' && cart.count > 0) || (name === 'Favourite' && favourite.count > 0)"
							class="bg-red-500 text-white text-[10px] px-2 rounded-full">
							{{ name === 'Cart' ? cart.count : favourite.count }}
						</span>
					</NuxtLink>
				</li>
			</ul>
		</div>
	</div>
</template>
