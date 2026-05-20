<script setup>
// app/app.vue এর স্ক্রিপ্টে এটি যোগ করুন
import 'bootstrap-icons/font/bootstrap-icons.css'
import Navbar from './components/navbar.vue';
import Footer from './components/footer.vue';
</script>
<template>
  <div class="bg-bgprimary relative w-screen">
    <Navbar class="sticky top-0 z-100 backdrop-blur-lg " />
    <div class=" max-w-350 mx-auto p-4">
      <NuxtPage />
    </div>
    <Footer />
  </div>
</template>
