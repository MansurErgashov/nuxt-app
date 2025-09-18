<script setup lang="ts">
import Header from '~/components/layouts/Header.vue';
</script>

<template>
  <div class="flex flex-col min-h-[100vh]">
    <!-- Header -->
    <Header></Header>

    <!-- Main content -->
    <main class="container mx-auto p-4 grow">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-100 text-center py-4 mt-8 border-t">
      <p class="text-gray-600">© {{ new Date().getFullYear() }} My Website</p>
    </footer>
  </div>
</template>
