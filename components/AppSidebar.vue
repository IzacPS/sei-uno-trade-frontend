<template>
  <div class="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg z-50">
    <!-- Logo -->
    <div class="p-6 gradient-bg">
      <h1 class="text-2xl font-bold text-white">ConectaSEI</h1>
      <p class="text-sm text-white opacity-90 mt-1">Gestão Inteligente</p>
    </div>

    <!-- Navigation -->
    <nav class="p-4">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="sidebar-link flex items-center px-4 py-3 rounded-lg mb-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
        :class="{ 'bg-[#667eea] text-white hover:bg-[#667eea]': isActive(item.path) }"
      >
        <UIcon :name="item.icon" class="w-5 h-5" />
        <span class="ml-3">{{ item.label }}</span>
        <span v-if="item.badge" class="ml-auto px-2 py-1 rounded-full text-xs font-semibold" :class="item.badgeClass">
          {{ item.badge }}
        </span>
        <span v-if="item.notification" class="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </NuxtLink>

      <hr class="my-4 border-gray-200 dark:border-gray-700">

      <NuxtLink
        to="/configuracoes"
        class="sidebar-link flex items-center px-4 py-3 rounded-lg mb-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
        :class="{ 'bg-[#667eea] text-white hover:bg-[#667eea]': route.path === '/configuracoes' }"
      >
        <UIcon name="i-lucide-settings" class="w-5 h-5" />
        <span class="ml-3">Configurações</span>
      </NuxtLink>

      <NuxtLink
        to="/ajuda"
        class="sidebar-link flex items-center px-4 py-3 rounded-lg mb-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <UIcon name="i-lucide-help-circle" class="w-5 h-5" />
        <span class="ml-3">Ajuda</span>
      </NuxtLink>
    </nav>

    <!-- User Profile -->
    <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
      <div class="flex items-center">
        <div class="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold">
          JS
        </div>
        <div class="ml-3 flex-1">
          <p class="text-sm font-semibold text-gray-800 dark:text-gray-200">João Silva</p>
          <p class="text-xs text-gray-500 dark:text-gray-400">Plano Profissional</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const menuItems = [
  {
    path: '/',
    label: 'Dashboard',
    icon: 'i-lucide-home',
  },
  {
    path: '/processos',
    label: 'Meus Processos',
    icon: 'i-lucide-folder',
    badge: '8',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
  },
  {
    path: '/intimacoes',
    label: 'Intimações',
    icon: 'i-lucide-bell',
    badge: '3',
    badgeClass: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    notification: true
  },
  {
    path: '/peticionar',
    label: 'Peticionar',
    icon: 'i-lucide-file-up',
  },
  {
    path: '/documentos',
    label: 'Documentos',
    icon: 'i-lucide-archive',
  },
  {
    path: '/orgaos',
    label: 'Órgãos Conectados',
    icon: 'i-lucide-building',
    badge: '5',
    badgeClass: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
  {
    path: '/relatorios',
    label: 'Relatórios',
    icon: 'i-lucide-bar-chart-2',
  }
]

const isActive = (path: string) => {
  return route.path === path || (path !== '/' && route.path.startsWith(path))
}
</script>

<style scoped>
.sidebar-link {
  position: relative;
}
</style>
