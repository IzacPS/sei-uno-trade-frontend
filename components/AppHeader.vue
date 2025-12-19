<template>
  <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-4">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-3xl font-bold text-gray-800 dark:text-gray-100">{{ pageTitle }}</h2>
        <p class="text-gray-600 dark:text-gray-400 mt-1">{{ pageSubtitle }}</p>
      </div>

      <div class="flex items-center gap-4">
        <!-- Search -->
        <div class="relative">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Buscar processos..."
            class="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
          <UIcon name="i-lucide-search" class="absolute left-3 top-3 text-gray-400 w-4 h-4" />
        </div>

        <!-- Notifications -->
        <button class="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
          <UIcon name="i-lucide-bell" class="text-gray-600 dark:text-gray-300 w-5 h-5" />
          <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const searchQuery = ref('')

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Visão geral dos seus processos administrativos' },
  '/processos': { title: 'Meus Processos', subtitle: 'Gerencie todos os seus processos em um só lugar' },
  '/intimacoes': { title: 'Intimações Eletrônicas', subtitle: 'Acompanhe suas intimações pendentes' },
  '/peticionar': { title: 'Peticionamento Assistido', subtitle: 'Envie petições e documentos' },
  '/documentos': { title: 'Gestão de Documentos', subtitle: 'Repositório centralizado de documentos' },
  '/orgaos': { title: 'Órgãos Conectados', subtitle: 'Gerencie suas conexões com órgãos públicos' },
  '/relatorios': { title: 'Relatórios e Analytics', subtitle: 'Análise de dados e estatísticas' },
  '/configuracoes': { title: 'Configurações', subtitle: 'Personalize sua experiência' }
}

const pageTitle = computed(() => {
  const pathKey = Object.keys(pageTitles).find(key => route.path === key || route.path.startsWith(key))
  return pageTitles[pathKey || '/']?.title || 'ConectaSEI'
})

const pageSubtitle = computed(() => {
  const pathKey = Object.keys(pageTitles).find(key => route.path === key || route.path.startsWith(key))
  return pageTitles[pathKey || '/']?.subtitle || ''
})
</script>
