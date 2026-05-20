<script setup>

const cart = useCartStore();

function removeFromCart(product) {
	cart.removeFromCart(product)
}

function productDecrement(product) {
	if (product.count > 1) {
		product.count--
	} else {
		cart.removeFromCart(product)
	}
}
</script>

<template>
	<div class="">
		<div class="flex justify-between">
			<h1 class="text-3xl font-bold">Your Cart</h1>
			<!-- Nuxt-এ navigateTo ব্যবহার করা বেশি ফাস্ট -->
			<h3 class="text-primary cursor-pointer hover:text-green-700" @click="navigateTo('/products')">
				<i class="bi bi-chevron-left mr-3"></i>Continue Shopping
			</h3>
		</div>

		<!-- Empty Cart View -->
		<div class="text-center" v-if="cart.count === 0">
			<p class="text-[200px] text-textmuted"><i class="bi bi-cart3"></i></p>
			<p class="text-xl font-medium">Your cart is empty</p>
			<p class="text-textmuted mt-2">Looks like you haven't added anything to your cart yet</p>
			<p class="mt-6">
				<button @click="navigateTo('/products')"
					class="px-6 py-2 rounded-lg shadow-lg hover:-translate-y-0.5 bg-primary text-white font-medium cursor-pointer transition duration-300">
					Browse Products
				</button>
			</p>
		</div>

		<!-- Cart Items View -->
		<div class="grid lg:grid-cols-3 gap-6" v-else>
			<div class="lg:col-span-2">
				<div class="rounded-xl bg-bgsecondary shadow-sm p-4 flex gap-4 mb-4 relative"
					v-for="x in cart.cart" :key="x.id">

					<div class="absolute top-3 right-4 text-textmuted cursor-pointer hover:text-red-500 z-10"
						@click="removeFromCart(x)">
						<i class="bi bi-x-lg"></i>
					</div>

					<div class="overflow-hidden w-25 cursor-pointer bg-imagebg rounded-lg">
						<img :src="x.image" class="w-full h-full object-contain hover:scale-110 duration-700">
					</div>

					<div class="flex flex-col justify-between flex-1">
						<div>
							<p class="">{{ x.title }}</p>
							<p class="font-bold text-textmuted text-sm">
								<span class="text-primary mr-2 text-lg">${{ (x.price * x.count).toFixed(2) }}</span>
								(${{ x.price }})
							</p>
						</div>

						<div class="rounded-lg border border-textmuted w-fit p-0">
							<button class="px-2 font-bold text-lg border-r border-textmuted cursor-pointer hover:bg-bgprimary"
								@click="productDecrement(x)">
								<i class="bi bi-dash-lg"></i>
							</button>
							<span class="px-4 ">{{ x.count }}</span>
							<button class="px-2 font-bold text-lg border-l border-textmuted cursor-pointer hover:bg-bgprimary"
								@click="x.count++">
								<i class="bi bi-plus-lg"></i>
							</button>
						</div>
					</div>
				</div>
			</div>

			<!-- Order Summary -->
			<div class="col bg-bgsecondary p-6 rounded-xl h-fit w-full">
				<h1 class="text-lg font-bold">Order Summary</h1>

				<ul class="grid gap-3 mt-6">
					<li class="flex justify-between">
						<h3 class="text-textmuted">Subtotal</h3>
						<h4 class="font-medium">${{ cart.subtotal.toFixed(2) }}</h4>
					</li>
					<li class="flex justify-between">
						<h3 class="text-textmuted">Shipping</h3>
						<h4 class="font-medium">${{ cart.shipping.toFixed(2) }}</h4>
					</li>
					<li class="flex justify-between">
						<h3 class="text-textmuted">Tax</h3>
						<h4 class="font-medium">${{ cart.tax.toFixed(2) }}</h4>
					</li>
					<li class="my-2">
						<hr class="text-textmuted">
					</li>
					<li class="flex justify-between text-lg font-bold">
						<h3 class="">Total</h3>
						<h4 class="text-primary">${{ cart.total.toFixed(2) }}</h4>
					</li>
					<li class="mt-3">
						<button
							class="bg-black text-white w-full p-2 font-medium rounded-lg hover:bg-primary cursor-pointer transition">
							Proceed to Checkout
						</button>
					</li>
					<li class="text-center text-textmuted text-sm mt-2">
						<i class="bi bi-lock mr-1"></i> Secure checkout
					</li>
				</ul>
			</div>
		</div>
	</div>
</template>
