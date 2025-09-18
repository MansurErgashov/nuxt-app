<template>
  <header class="bg-gray-800 text-white p-4">
    <nav class="container mx-auto flex justify-between items-center">
      <!-- Logo yoki nom -->
      <h1 class="text-xl font-bold">My Website</h1>

      <!-- Navigation links -->
      <ul class="flex space-x-6">
        <li>
          <NuxtLink
            to="/"
            class="hover:text-yellow-400"
            active-class="text-yellow-400 font-semibold"
          >
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/about"
            class="hover:text-yellow-400"
            active-class="text-yellow-400 font-semibold"
          >
            About
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/contact"
            class="hover:text-yellow-400"
            active-class="text-yellow-400 font-semibold"
          >
            Contact
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
