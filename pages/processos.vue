<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100">Meus Processos</h3>
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Gerencie todos os seus processos em um só lugar</p>
      </div>
      <NuxtLink
        to="/peticionar"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
      >
        <UIcon name="i-lucide-plus" class="w-4 h-4" />
        Novo Processo
      </NuxtLink>
    </div>

    <!-- Filtros -->
    <div class="flex gap-3 mb-6">
      <select
        v-model="filters.status"
        class="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      >
        <option value="">Todos os status</option>
        <option value="ativo">Ativos</option>
        <option value="intimacao">Com intimação</option>
        <option value="concluido">Concluídos</option>
      </select>

      <select
        v-model="filters.organ"
        class="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      >
        <option value="">Todos os órgãos</option>
        <option value="ibama">IBAMA</option>
        <option value="inpi">INPI</option>
        <option value="receita">Receita Federal</option>
        <option value="prefeitura">Prefeitura SP</option>
      </select>

      <input
        v-model="filters.search"
        type="text"
        placeholder="Buscar por número..."
        class="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      >
    </div>

    <!-- Lista de processos -->
    <div class="space-y-3">
      <div
        v-for="process in filteredProcesses"
        :key="process.id"
        :class="['process-card cursor-pointer', { urgent: process.urgent }]"
        @click="openProcessModal(process)"
      >
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <h4 class="font-semibold text-gray-800 dark:text-gray-100">{{ process.id }}</h4>
              <span :class="['status-badge', `status-${process.status}`]">
                {{ process.statusLabel }}
              </span>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ process.title }}</p>
            <div class="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-building" class="w-3 h-3" />
                {{ getOrganName(process.title) }}
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-calendar" class="w-3 h-3" />
                {{ process.startedAt || 'Recente' }}
              </span>
              <span v-if="process.deadline" class="flex items-center gap-1 text-red-600 dark:text-red-400">
                <UIcon name="i-lucide-clock" class="w-3 h-3" />
                Prazo: {{ process.deadline }}
              </span>
            </div>
          </div>
          <div class="flex gap-2">
            <button
              class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
              title="Visualizar"
              @click.stop="openProcessModal(process)"
            >
              <UIcon name="i-lucide-eye" class="text-gray-600 dark:text-gray-300 w-4 h-4" />
            </button>
            <button
              v-if="process.status === 'intimacao'"
              class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
              title="Responder"
              @click.stop="respondToProcess(process)"
            >
              <UIcon name="i-lucide-reply" class="text-blue-600 dark:text-blue-400 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Process Modal -->
    <ProcessModal v-model:open="isModalOpen" :process="selectedProcess" />
  </div>
</template>

<script setup lang="ts">
const { mockData } = useMockData()

const filters = ref({
  status: '',
  organ: '',
  search: ''
})

const processes = ref(mockData.processes)
const isModalOpen = ref(false)
const selectedProcess = ref(null)

const filteredProcesses = computed(() => {
  return processes.value.filter(process => {
    const matchStatus = !filters.value.status || process.status === filters.value.status
    const matchSearch = !filters.value.search || process.id.toLowerCase().includes(filters.value.search.toLowerCase())
    return matchStatus && matchSearch
  })
})

const getOrganName = (title: string) => {
  if (title.includes('IBAMA')) return 'IBAMA'
  if (title.includes('INPI')) return 'INPI'
  if (title.includes('Receita')) return 'Receita Federal'
  if (title.includes('Prefeitura')) return 'Prefeitura SP'
  return 'Órgão Público'
}

const openProcessModal = (process: any) => {
  selectedProcess.value = process
  isModalOpen.value = true
}

const respondToProcess = (process: any) => {
  navigateTo('/peticionar')
}
</script>
