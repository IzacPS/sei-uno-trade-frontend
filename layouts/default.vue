<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Sidebar -->
    <AppSidebar />

    <!-- Main Content -->
    <div class="ml-64 min-h-screen">
      <!-- Header -->
      <AppHeader />

      <!-- Page Content -->
      <main class="p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// Layout é carregado automaticamente pelo Nuxt
</script>
