<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">Relatórios e Analytics</h3>

    <!-- Charts Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <!-- Processos por Status -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <h4 class="font-semibold text-gray-800 dark:text-gray-100 mb-4">Processos por Status</h4>
        <div class="space-y-3">
          <div v-for="item in statusData" :key="item.label">
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-600 dark:text-gray-400">{{ item.label }}</span>
              <span class="font-semibold text-gray-800 dark:text-gray-100">{{ item.percentage }}%</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                :class="`h-2 rounded-full ${item.color}`"
                :style="{ width: `${item.percentage}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tempo Médio por Órgão -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <h4 class="font-semibold text-gray-800 dark:text-gray-100 mb-4">Tempo Médio por Órgão</h4>
        <div class="space-y-3">
          <div v-for="item in timeData" :key="item.organ" class="flex justify-between items-center">
            <span class="text-sm text-gray-600 dark:text-gray-400">{{ item.organ }}</span>
            <span class="text-sm font-semibold text-gray-800 dark:text-gray-100">{{ item.days }} dias</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Export Button -->
    <button class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2">
      <UIcon name="i-lucide-download" class="w-4 h-4" />
      Exportar Relatório Completo
    </button>
  </div>
</template>

<script setup lang="ts">
const statusData = ref([
  { label: 'Em análise', percentage: 40, color: 'bg-blue-600 dark:bg-blue-500' },
  { label: 'Aguardando resposta', percentage: 30, color: 'bg-yellow-600 dark:bg-yellow-500' },
  { label: 'Concluídos', percentage: 25, color: 'bg-green-600 dark:bg-green-500' },
  { label: 'Outros', percentage: 5, color: 'bg-gray-600 dark:bg-gray-500' }
])

const timeData = ref([
  { organ: 'INPI', days: 45 },
  { organ: 'IBAMA', days: 30 },
  { organ: 'Receita Federal', days: 15 },
  { organ: 'Prefeitura SP', days: 20 }
])
</script>
