<template>
  <div>
    <!-- Header -->
    <header class="bg-gray-800 text-white p-4">
      <nav class="container mx-auto flex justify-between items-center">
        <h1 class="text-xl font-bold">My Website</h1>
        <ul class="flex space-x-4">
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/about">About</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact</NuxtLink></li>
        </ul>
      </nav>
    </header>

    <!-- Main content -->
    <main class="container mx-auto p-4">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-100 text-center py-4 mt-8 border-t">
      <p class="text-gray-600">© {{ new Date().getFullYear() }} My Website</p>
    </footer>
  </div>
</template>
