<template>
  <UModal v-model="isOpen" :ui="{ width: 'max-w-3xl' }">
    <UCard>
      <template #header>
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Processo {{ process?.id }}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mt-1">{{ process?.title }}</p>
          </div>
          <button @click="isOpen = false" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <UIcon name="i-lucide-x" class="w-6 h-6" />
          </button>
        </div>
      </template>

      <div class="space-y-6">
        <!-- Status Grid -->
        <div class="grid grid-cols-3 gap-4">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
            <span :class="['status-badge', `status-${process?.status}`]">
              {{ process?.statusLabel }}
            </span>
          </div>
          <div v-if="process?.deadline">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Prazo</p>
            <p class="text-sm font-semibold text-red-600 dark:text-red-400 flex items-center gap-1">
              <UIcon name="i-lucide-clock" class="w-4 h-4" />
              {{ process.deadline }}
            </p>
          </div>
          <div v-if="process?.updatedAt">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Última atualização</p>
            <p class="text-sm font-semibold text-gray-800 dark:text-gray-100">{{ process.updatedAt }}</p>
          </div>
        </div>

        <!-- Andamentos Recentes -->
        <div>
          <h4 class="font-semibold text-gray-800 dark:text-gray-100 mb-3">Andamentos Recentes</h4>
          <div class="space-y-1">
            <div v-for="(item, index) in mockTimeline" :key="index" class="timeline-item">
              <div class="timeline-dot" :style="{ borderColor: getTimelineColor(item.type) }"></div>
              <div>
                <p class="text-sm font-medium text-gray-800 dark:text-gray-100">{{ item.title }}</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">{{ item.description }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">{{ item.date }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Documentos -->
        <div>
          <h4 class="font-semibold text-gray-800 dark:text-gray-100 mb-3">Documentos do Processo</h4>
          <div class="space-y-2">
            <div
              v-for="doc in mockDocuments"
              :key="doc.id"
              :class="[
                'flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition',
                doc.urgent ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800' : 'bg-gray-50 dark:bg-gray-800/50'
              ]"
            >
              <div class="flex items-center">
                <UIcon name="i-lucide-file-text" class="text-red-500 w-5 h-5 mr-3" />
                <div>
                  <p class="text-sm font-medium text-gray-800 dark:text-gray-100">{{ doc.name }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ doc.size }} - {{ doc.date }}</p>
                </div>
              </div>
              <button class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                <UIcon name="i-lucide-download" class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex gap-3">
          <button class="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition inline-flex items-center justify-center gap-2">
            <UIcon name="i-lucide-reply" class="w-4 h-4" />
            Responder Intimação
          </button>
          <button class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition inline-flex items-center gap-2">
            <UIcon name="i-lucide-download" class="w-4 h-4" />
            Baixar Tudo
          </button>
        </div>
      </template>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
const props = defineProps<{
  open: boolean
  process: any
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value)
})

const { mockData } = useMockData()

const mockDocuments = computed(() => {
  return mockData.documents.filter(doc => doc.processId === props.process?.id)
})

const mockTimeline = computed(() => {
  return mockData.timeline
})

const getTimelineColor = (type: string) => {
  const colors: Record<string, string> = {
    intimacao: '#f59e0b',
    movimento: '#667eea',
    protocolo: '#10b981'
  }
  return colors[type] || '#667eea'
}
</script>
