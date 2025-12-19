<template>
  <div>
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Processos Ativos"
        :value="stats.activeProcesses"
        icon="i-lucide-folder-open"
        icon-bg-color="bg-blue-100 dark:bg-blue-900/30"
        icon-color="text-blue-600 dark:text-blue-400"
        trend-text="2 novos este mês"
        trend-icon="i-lucide-arrow-up"
        trend-color="text-green-600 dark:text-green-400"
      />
      <StatCard
        title="Intimações Pendentes"
        :value="stats.pendingNotifications"
        icon="i-lucide-bell"
        icon-bg-color="bg-yellow-100 dark:bg-yellow-900/30"
        icon-color="text-yellow-600 dark:text-yellow-400"
        trend-text="1 urgente"
        trend-icon="i-lucide-alert-triangle"
        trend-color="text-red-600 dark:text-red-400"
      />
      <StatCard
        title="Órgãos Conectados"
        :value="stats.connectedOrgans"
        icon="i-lucide-building"
        icon-bg-color="bg-green-100 dark:bg-green-900/30"
        icon-color="text-green-600 dark:text-green-400"
        trend-text="Todos sincronizados"
        trend-icon="i-lucide-check-circle"
        trend-color="text-green-600 dark:text-green-400"
      />
      <StatCard
        title="Prazo Médio"
        :value="stats.averageDeadline"
        icon="i-lucide-clock"
        icon-bg-color="bg-purple-100 dark:bg-purple-900/30"
        icon-color="text-purple-600 dark:text-purple-400"
        trend-text="Para próxima ação"
        trend-icon="i-lucide-info"
        trend-color="text-gray-600 dark:text-gray-400"
      />
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Processos Recentes -->
      <div class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100">Processos Recentes</h3>
          <NuxtLink to="/processos" class="text-blue-600 dark:text-blue-400 text-sm hover:text-blue-700 dark:hover:text-blue-300">
            Ver todos
          </NuxtLink>
        </div>

        <div class="space-y-3">
          <div
            v-for="process in recentProcesses"
            :key="process.id"
            :class="['process-card cursor-pointer', { urgent: process.urgent }]"
            @click="openProcessModal(process)"
          >
            <div class="flex justify-between items-start mb-2">
              <div>
                <h4 class="font-semibold text-gray-800 dark:text-gray-100">{{ process.id }}</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ process.title }}</p>
              </div>
              <span :class="['status-badge', `status-${process.status}`]">
                <UIcon :name="getStatusIcon(process.status)" class="mr-1 w-3 h-3" />
                {{ process.statusLabel }}
              </span>
            </div>
            <div class="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-3 gap-3">
              <span v-if="process.deadline" class="flex items-center gap-1">
                <UIcon name="i-lucide-clock" class="w-3 h-3" />
                Prazo: {{ process.deadline }}
              </span>
              <span v-if="process.updatedAt" class="flex items-center gap-1">
                <UIcon name="i-lucide-refresh-cw" class="w-3 h-3" />
                {{ process.updatedAt }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar Direita -->
      <div class="space-y-6">
        <!-- Próximos Prazos -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Próximos Prazos</h3>
          <div class="space-y-4">
            <div v-for="deadline in upcomingDeadlines" :key="deadline.date" class="flex items-start">
              <div :class="`w-12 h-12 ${deadline.urgency === 'high' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-yellow-100 dark:bg-yellow-900/30'} rounded-lg flex items-center justify-center flex-shrink-0`">
                <div class="text-center">
                  <p :class="`text-lg font-bold ${deadline.urgency === 'high' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`">
                    {{ deadline.day }}
                  </p>
                  <p :class="`text-xs ${deadline.urgency === 'high' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`">
                    {{ deadline.month }}
                  </p>
                </div>
              </div>
              <div class="ml-3 flex-1">
                <p class="text-sm font-semibold text-gray-800 dark:text-gray-100">{{ deadline.action }}</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">{{ deadline.processId }}</p>
                <p :class="`text-xs mt-1 flex items-center gap-1 ${deadline.urgency === 'high' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`">
                  <UIcon name="i-lucide-clock" class="w-3 h-3" />
                  {{ deadline.timeLeft }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Assistente IA -->
        <div class="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-sm p-6 text-white">
          <div class="flex items-center mb-3">
            <UIcon name="i-lucide-bot" class="w-6 h-6 mr-3" />
            <h3 class="text-lg font-semibold">Assistente IA</h3>
          </div>
          <p class="text-sm opacity-90 mb-4">
            Precisa de ajuda com algum processo? Nosso assistente pode sugerir respostas e documentos.
          </p>
          <button class="bg-white text-purple-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition">
            <UIcon name="i-lucide-message-circle" class="w-4 h-4 inline mr-2" />
            Iniciar conversa
          </button>
        </div>

        <!-- Atividade Recente -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Atividade Recente</h3>
          <div class="space-y-1">
            <div v-for="(activity, index) in recentActivity" :key="index" class="timeline-item">
              <div class="timeline-dot" :style="{ borderColor: activity.color }"></div>
              <div>
                <p class="text-sm font-medium text-gray-800 dark:text-gray-100">{{ activity.title }}</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">{{ activity.processId }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">{{ activity.time }}</p>
              </div>
            </div>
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

const stats = ref({
  activeProcesses: 8,
  pendingNotifications: 3,
  connectedOrgans: 5,
  averageDeadline: '12d'
})

const recentProcesses = ref(mockData.processes)

const upcomingDeadlines = ref([
  {
    day: '15',
    month: 'NOV',
    action: 'Responder intimação',
    processId: 'Proc. 12345.678/2024-10',
    timeLeft: 'Em 3 dias',
    urgency: 'high'
  },
  {
    day: '22',
    month: 'NOV',
    action: 'Apresentar documentos',
    processId: 'Proc. 55555.111/2024-08',
    timeLeft: 'Em 10 dias',
    urgency: 'medium'
  }
])

const recentActivity = ref([
  { title: 'Nova movimentação', processId: 'Proc. 98765.432/2024-09', time: 'Há 2 horas', color: '#667eea' },
  { title: 'Processo concluído', processId: 'Proc. 77777.999/2024-07', time: 'Há 2 dias', color: '#10b981' },
  { title: 'Nova intimação', processId: 'Proc. 12345.678/2024-10', time: 'Há 3 dias', color: '#f59e0b' }
])

const isModalOpen = ref(false)
const selectedProcess = ref(null)

const getStatusIcon = (status: string) => {
  const icons: Record<string, string> = {
    intimacao: 'i-lucide-alert-circle',
    ativo: 'i-lucide-hourglass',
    aguardando: 'i-lucide-pause-circle',
    concluido: 'i-lucide-check-circle'
  }
  return icons[status] || 'i-lucide-circle'
}

const openProcessModal = (process: any) => {
  selectedProcess.value = process
  isModalOpen.value = true
}
</script>
